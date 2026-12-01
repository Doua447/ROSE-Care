import VideoCard from '../components/VideoCard.jsx'
import { TH, V, RESOURCES } from '../data.js'
import { recs } from '../recs.js'
import { useApp } from '../context/AppContext.jsx'

// Page des vidéos éducatives
export default function Videos() {

  // Récupérer les données et fonctions du contexte
  const {
    cat,
    setCat,
    prefs,
    togglePersonalization,
    clearHistory
  } = useApp()

  // Filtrer les vidéos selon la catégorie sélectionnée
  const list = V.filter(v => cat < 0 || v.th === cat)

  // Récupérer les thèmes consultés
  const keys = Object.keys(prefs.sc)

  // Préparer le texte de l'historique
  const hist = !prefs.on
    ? 'Aucun historique enregistré.'
    : keys.length
      ? 'Thèmes retenus : ' +
        keys.map(t => `${t} (${prefs.sc[t]})`).join(', ')
      : 'Aucun historique pour le moment.'

  // Obtenir les vidéos recommandées
  const recommended = recs(4, prefs)

  return (
    <section className="scr on">

      <h1>Vidéos éducatives</h1>

      {/* Choisir une catégorie */}
      <div className="row" style={{ margin: '12px 0' }}>

        {['Toutes', ...TH].map((category, i) => (
          <button
            key={category}
            className={'chip' + (cat === i - 1 ? ' on' : '')}
            onClick={() => setCat(i - 1)}
          >
            {category}
          </button>
        ))}

      </div>


      {/* Paramètres de personnalisation */}
      {cat < 0 && (
        <div className="card">

          <div className="sb">
            <div>
              <h3>Personnalisation</h3>
              <p className="mu">
                Activez cette option pour recevoir des recommandations
                adaptées aux thèmes qui vous intéressent.
              </p>
            </div>

            {/* Activer ou désactiver la personnalisation */}
            <button
              className="sw"
              role="switch"
              aria-checked={prefs.on}
              aria-label="Activer la personnalisation"
              onClick={togglePersonalization}
            />
          </div>

          {/* Afficher l'historique */}
          <p className="mu" style={{ marginTop: 8 }}>
            {hist}
          </p>

          {/* Effacer l'historique */}
          <button
            className="btn o"
            style={{ minHeight: 44, marginTop: 8 }}
            onClick={clearHistory}
          >
            Effacer mon historique
          </button>

        </div>
      )}


      {/* Afficher les recommandations dans la catégorie Toutes */}
      {cat < 0 && (
        <>
          <h2>
            {prefs.on ? 'Recommandé pour vous' : 'Suggestions par thème'}
          </h2>

          <div>
            {recommended.map(([video, reason]) => (
              <VideoCard
                key={video.id}
                v={video}
                reason={reason}
              />
            ))}
          </div>
        </>
      )}


      {/* Afficher les vidéos de la catégorie sélectionnée */}
      <h2>
        {cat < 0 ? 'Toutes les vidéos' : `Vidéos : ${TH[cat]}`}
      </h2>

      <div>

        {list.length > 0 ? (
          list.map(video => (
            <VideoCard key={video.id} v={video} />
          ))
        ) : (
          <p className="mu">
            Aucune vidéo trouvée dans cette catégorie.
          </p>
        )}

      </div>


      {/* Afficher les fiches et ressources externes */}
      {cat < 0 && (
        <>
          <h2>Fiches et ressources</h2>

          <div>
            {RESOURCES.map(resource => (
              <a
                key={resource.url}
                className="card"
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'block',
                  textDecoration: 'none',
                  color: 'inherit'
                }}
              >
                <h3>{resource.t}</h3>
                <p className="mu">{resource.src}</p>
              </a>
            ))}
          </div>
        </>
      )}

      {/* Avertissement médical */}
      <p className="disc">
        L’application ne remplace pas un professionnel de santé.
      </p>

    </section>
  )
}
