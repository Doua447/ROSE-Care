import { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'

// Composant d'inscription et de connexion
export default function Auth() {

  // Récupérer les fonctions du contexte global
  const { authMode, setAuthMode, setName, go, toast } = useApp()

  // Vérifier si l'utilisateur est en mode inscription
  const up = authMode === 'up'

  // États des champs du formulaire
  const [nm, setNm] = useState('Amira')
  const [em, setEm] = useState('amira@exemple.tn')
  const [pw, setPw] = useState('motdepasse')
  const [ck, setCk] = useState(false)

  // Valider le formulaire et accéder à l'accueil
  const submit = () => {

    // Vérifier le consentement lors de l'inscription
    if (up && !ck) {
      toast('Merci d’accepter le consentement pour continuer.')
      return
    }

    // Enregistrer le nom et ouvrir la page d'accueil
    setName(nm.trim() || 'Amira')
    go(3)
  }

  return (
    <section className="scr full on">

      <h1>Bonjour</h1>
      <p className="mu">Créez votre compte ou connectez-vous.</p>

      {/* Choisir entre inscription et connexion */}
      <div className="row" style={{ margin: '14px 0' }}>
        <button
          className={'chip' + (up ? ' on' : '')}
          onClick={() => setAuthMode('up')}
        >
          Inscription
        </button>

        <button
          className={'chip' + (!up ? ' on' : '')}
          onClick={() => setAuthMode('in')}
        >
          Connexion
        </button>
      </div>

      {/* Champ du nom : visible uniquement lors de l'inscription */}
      {up && (
        <>
          <label htmlFor="nm">Nom</label>
          <input
            id="nm"
            value={nm}
            onChange={e => setNm(e.target.value)}
            autoComplete="name"
          />
        </>
      )}

      {/* Champ de l'adresse e-mail */}
      <label htmlFor="em" style={{ display: 'block', marginTop: 10 }}>
        Adresse e-mail
      </label>

      <input
        id="em"
        type="email"
        value={em}
        onChange={e => setEm(e.target.value)}
        autoComplete="email"
      />

      {/* Champ du mot de passe */}
      <label htmlFor="pw" style={{ display: 'block', marginTop: 10 }}>
        Mot de passe
      </label>

      <input
        id="pw"
        type="password"
        value={pw}
        onChange={e => setPw(e.target.value)}
        autoComplete="current-password"
      />

      {/* Option de récupération du mot de passe */}
      <button
        className="btn o"
        style={{ minHeight: 44, marginTop: 6, border: 0 }}
        onClick={() => toast('Un lien de réinitialisation serait envoyé par e-mail (démo).')}
      >
        Mot de passe oublié ?
      </button>

      {/* Consentement : uniquement lors de l'inscription */}
      {up && (
        <label style={{
          display: 'flex',
          gap: 10,
          alignItems: 'flex-start',
          marginTop: 10,
          fontWeight: 600,
          lineHeight: 1.4
        }}>
          <input
            type="checkbox"
            checked={ck}
            onChange={e => setCk(e.target.checked)}
            style={{
              width: 24,
              minHeight: 24,
              margin: 0,
              flex: 'none'
            }}
          />

          J’accepte l’utilisation de mes données personnelles,
          uniquement pour faire fonctionner l’application
          (sans partage ni publicité).
        </label>
      )}

      {/* Bouton principal du formulaire */}
      <button className="btn" onClick={submit}>
        {up ? 'Créer mon compte' : 'Se connecter'}
      </button>

    </section>
  )
}
