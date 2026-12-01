// Importation des hooks et composants nécessaires
import { useState } from 'react'
import Icon from './Icon.jsx'
import { useApp } from '../context/AppContext.jsx'


// ==========================================
// Fenêtre de lecture d'une vidéo
// ==========================================
function VideoSheet({ v }) {
  const { bump, closeSheet } = useApp()
  const [playing, setPlaying] = useState(false)

  return (
    <>
      {/* Afficher le lecteur après le clic sur Lecture */}
      {playing ? (
        <iframe
          title={v.t}
          src={`https://www.youtube-nocookie.com/embed/${v.yt}?autoplay=1&rel=0`}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          style={{
            width: '100%',
            aspectRatio: '16 / 9',
            border: 0,
            borderRadius: 14,
            background: '#000'
          }}
        />
      ) : (
        // Afficher la miniature de la vidéo
        <button
          className="th"
          aria-label="Lire la vidéo"
          onClick={() => {
            bump(v, 2)
            setPlaying(true)
          }}
          style={{
            width: '100%',
            height: 150,
            border: 0,
            backgroundImage: `url(https://i.ytimg.com/vi/${v.yt}/hqdefault.jpg)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <Icon name="play" size={56} />
        </button>
      )}

      {/* Informations sur la vidéo */}
      <h2 style={{ marginTop: 12 }}>{v.t}</h2>
      <p className="mu">
        Source : {v.src}{v.d ? ' · ' + v.d : ''}
      </p>

      {/* Lien vers la source originale */}
      <p className="mu">
        <a href={v.url} target="_blank" rel="noopener noreferrer">
          Voir la source
        </a>
      </p>

      <p className="mu" style={{ marginTop: 6 }}>
        Cette vidéo informe et ne remplace pas un avis médical.
      </p>

      {/* Marquer la vidéo comme regardée */}
      <button
        className="btn o"
        onClick={() => {
          bump(v, 3, true)
          closeSheet()
        }}
      >
        J’ai tout regardé
      </button>

      {/* Fermer la fenêtre */}
      <button className="btn o" style={{ border: 0 }} onClick={closeSheet}>
        Fermer
      </button>
    </>
  )
}


// ==========================================
// Fenêtre d'affichage d'un témoignage
// ==========================================
function TestimonialSheet({ t }) {
  const { closeSheet } = useApp()

  return (
    <>
      {/* Afficher la vidéo si elle existe */}
      {t.yt && (
        <iframe
          title={t.title}
          src={`https://www.youtube-nocookie.com/embed/${t.yt}?rel=0`}
          allowFullScreen
          style={{
            width: '100%',
            aspectRatio: '16 / 9',
            border: 0,
            borderRadius: 14,
            background: '#000'
          }}
        />
      )}

      {/* Informations du témoignage */}
      <h2 style={{ marginTop: 12 }}>{t.title}</h2>
      <p className="mu">{t.name} · publié avec son consentement</p>

      {/* Texte du témoignage si disponible */}
      {t.text && (
        <p style={{ marginTop: 10, lineHeight: 1.5 }}>
          {t.text}
        </p>
      )}

      <button className="btn" onClick={closeSheet}>
        Fermer
      </button>
    </>
  )
}


// ==========================================
// Fenêtre de demande d'accompagnement
// ==========================================
function SupportSheet() {
  const { closeSheet, toast } = useApp()

  // États du formulaire
  const [agree, setAgree] = useState(false)
  const [sent, setSent] = useState(false)
  const [mode, setMode] = useState('Parler à un psychologue')

  // Afficher un message après l'envoi
  if (sent) {
    return (
      <>
        <h2>Demande envoyée</h2>
        <p className="mu">
          Votre demande a bien été enregistrée.
          Une réponse n’est pas garantie immédiatement.
          En cas d’urgence : 190.
        </p>
        <button className="btn" onClick={closeSheet}>
          Fermer
        </button>
      </>
    )
  }

  return (
    <>
      <h2>Demande d’accompagnement</h2>

      {/* Choisir le type d'accompagnement souhaité */}
      <label htmlFor="mo" style={{ display: 'block', marginTop: 8 }}>
        Je souhaite
      </label>

      <select
        id="mo"
        value={mode}
        onChange={e => setMode(e.target.value)}
      >
        <option>Parler à un psychologue</option>
        <option>Rejoindre un groupe de parole</option>
        <option>Être orientée vers un médecin</option>
      </select>

      {/* Demander le consentement de l'utilisatrice */}
      <label style={{
        display: 'flex',
        gap: 10,
        marginTop: 12,
        fontWeight: 600
      }}>
        <input
          type="checkbox"
          checked={agree}
          onChange={e => setAgree(e.target.checked)}
          style={{
            width: 24,
            minHeight: 24,
            margin: 0,
            flex: 'none'
          }}
        />
        J’accepte d’être contactée par un professionnel qualifié.
      </label>

      {/* Vérifier le consentement avant l'envoi */}
      <button
        className="btn"
        onClick={() =>
          agree
            ? setSent(true)
            : toast('Merci de donner votre accord.')
        }
      >
        Envoyer ma demande
      </button>

      {/* Annuler la demande */}
      <button
        className="btn o"
        style={{ border: 0 }}
        onClick={closeSheet}
      >
        Annuler
      </button>
    </>
  )
}


// ==========================================
// Composant principal : gestion des fenêtres
// ==========================================
export default function Sheet() {
  const { sheet, closeSheet } = useApp()

  return (
    <div
      className={'sheet' + (sheet ? ' on' : '')}

      // Fermer la fenêtre si l'utilisateur clique à l'extérieur
      onClick={e => {
        if (e.target === e.currentTarget) closeSheet()
      }}
    >
      <div>
        {/* Afficher le contenu selon le type de fenêtre */}
        {sheet?.type === 'video' && <VideoSheet v={sheet.v} />}

        {sheet?.type === 'testimonial' && (
          <TestimonialSheet t={sheet.t} />
        )}

        {sheet?.type === 'support' && <SupportSheet />}
      </div>
    </div>
  )
}
