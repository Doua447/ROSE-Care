import Icon from './Icon.jsx'
import { TH } from '../data.js'
import { useApp } from '../context/AppContext.jsx'

// Composant qui affiche une carte vidéo
export default function VideoCard({ v, reason }) {

  // Récupérer la fonction qui ouvre une fenêtre
  const { openSheet } = useApp()

  return (
    // Ouvrir les détails de la vidéo au clic
    <button
      className="vc"
      onClick={() => openSheet({ type: 'video', v })}
    >

      {/* Icône de lecture */}
      <div className={'th' + (v.th % 2 ? ' v' : '')}>
        <Icon name="play" />
      </div>

      {/* Informations de la vidéo */}
      <div>

        {/* Catégorie et date */}
        <div className="tag">
          {TH[v.th]}
          {v.d && ' · ' + v.d}
        </div>

        {/* Titre */}
        <h3>{v.t}</h3>

        {/* Source de la vidéo */}
        <div className="mu" style={{ fontSize: 12 }}>
          Source : {v.src}
        </div>

        {/* Raison de la recommandation si disponible */}
        {reason && (
          <div className="mu" style={{ fontSize: 12 }}>
            {reason}
          </div>
        )}

      </div>
    </button>
  )
}
