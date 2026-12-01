import { useState } from 'react'
import Icon from '../components/Icon.jsx'
import VideoCard from '../components/VideoCard.jsx'
import { TILES } from '../data.js'
import { recs } from '../recs.js'
import { useApp } from '../context/AppContext.jsx'

// Page d'accueil de l'application ROSE Care
export default function Home() {

  // Récupérer les informations et fonctions du contexte
  const { name, go, setCat, prefs, runSearch } = useApp()

  // Stocker le texte saisi dans la barre de recherche
  const [q, setQ] = useState('')

  // Effectuer une recherche de vidéos
  const onSearch = e => {
    e.preventDefault()

    // Afficher toutes les catégories
    setCat(-1)

    // Enregistrer la recherche
    runSearch(q.trim())

    // Ouvrir la page des vidéos
    go(4)
  }

  return (
    <section className="scr on">

      {/* Message de bienvenue */}
      <div className="hero">
        <p style={{ opacity: 0.9, fontSize: 13 }}>ROSE Care</p>
        <h1>Bonjour, {name}</h1>
        <p style={{ fontSize: 14, marginTop: 4 }}>
          Prenez soin de vous, une étape à la fois.
        </p>
      </div>

      {/* Barre de recherche */}
      <form
        className="row"
        style={{ flexWrap: 'nowrap' }}
        onSubmit={onSearch}
      >
        <input
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Rechercher une vidéo ou un sujet"
          aria-label="Rechercher"
          style={{ margin: 0 }}
        />

        <button
          type="submit"
          className="chip on"
          aria-label="Lancer la recherche"
          style={{ width: 46, padding: 0 }}
        >
          OK
        </button>
      </form>


      {/* Accès rapide aux fonctionnalités */}
      <h2>Accès rapide</h2>

      <div className="tiles">
        {TILES.map(([screen, label, icon, category]) => (

          <button
            key={label}
            className="tile"

            // Ouvrir la page et sélectionner la catégorie si nécessaire
            onClick={() => {
              if (category !== undefined) {
                setCat(category)
              }

              go(screen)
            }}
          >
            <Icon name={icon} />
            <span>{label}</span>
          </button>

        ))}
      </div>


      {/* Vidéos recommandées */}
      <h2>Vidéos pour vous</h2>

      <div>
        {recs(3, prefs).map(([video, reason]) => (
          <VideoCard
            key={video.id}
            v={video}
            reason={reason}
          />
        ))}
      </div>

    </section>
  )
}
