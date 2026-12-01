import { V } from './data.js'

// Calcule le score de pertinence d'une vidéo
export function score(video, scores) {
  // Additionne les scores des thèmes associés à la vidéo
  const total = video.tg.reduce(
    (sum, tag) => sum + (scores[tag] || 0),
    0
  )

  // Donne un petit bonus aux vidéos récentes
  const bonus = video.dt >= '2026-10' ? 0.5 : 0

  return total + bonus
}

// Retourne les meilleures recommandations avec leur raison
export function recs(n, { on, sc, seen }) {

  // Cas 1 : personnalisation désactivée ou aucun score disponible
  if (!on || Object.keys(sc).length === 0) {
    const suggestions = []
    let i = 0

    // Sélectionne des vidéos de thèmes différents
    while (suggestions.length < n && i < 10) {
      const video = V.find(
        v =>
          v.th === i % 5 &&
          !suggestions.includes(v) &&
          !seen.includes(v.id)
      )

      if (video) suggestions.push(video)
      i++
    }

    // Retourne les vidéos avec une raison générale
    return suggestions.map(video => [
      video,
      'Sélection par thème'
    ])
  }

  // Cas 2 : personnalisation activée
  // Exclut les vidéos déjà consultées et trie par score
  const suggestions = V
    .filter(video => !seen.includes(video.id))
    .sort((a, b) => score(b, sc) - score(a, sc))
    .slice(0, n)

  // Garde toujours une vidéo de prévention si possible
  if (!suggestions.some(video => video.th === 0)) {
    const prevention = V.find(
      video =>
        video.th === 0 &&
        !seen.includes(video.id) &&
        !suggestions.includes(video)
    )

    if (prevention && suggestions.length > 0) {
      suggestions[suggestions.length - 1] = prevention
    }
  }

  // Associe chaque vidéo à une explication personnalisée
  return suggestions.map(video => {
    const bestTag = [...video.tg].sort(
      (a, b) => (sc[b] || 0) - (sc[a] || 0)
    )[0]

    const reason =
      video.th === 0 && !(sc[bestTag] > 0)
        ? 'Thème de prévention toujours proposé'
        : `Parce que vous avez consulté : ${bestTag}`

    return [video, reason]
  })
}
