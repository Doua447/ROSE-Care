import Icon from '../components/Icon.jsx'
import { useApp } from '../context/AppContext.jsx'

// Page de bienvenue de ROSE Care
export default function Welcome() {

  // Récupérer les fonctions de navigation
  const { go, setAuthMode } = useApp()

  return (
    <section
      className="scr full on"
      style={{ textAlign: 'center', paddingTop: 60 }}
    >

      {/* Logo de l'application */}
      <div className="logo">
        <Icon name="rose" size={56} />
      </div>

      <h1>ROSE Care</h1>

      <p className="mu" style={{ margin: '6px 0 18px' }}>
        Votre compagnon de prévention et d’accompagnement
      </p>


      {/* Présentation de l'application */}
      <div className="card" style={{ textAlign: 'left' }}>
        <h3>Bienvenue</h3>

        <p className="mu" style={{ marginTop: 6 }}>
          Des informations validées par des professionnels de santé,
          des rappels, la caravane médicale, des témoignages et un
          assistant bienveillant. Toute l’année, à votre rythme.
        </p>
      </div>


      {/* Avertissement sur le prototype */}
      <div className="card" style={{ textAlign: 'left' }}>
        <p className="mu">
          Prototype étudiant : données fictives, aucun diagnostic.
          L’application ne remplace pas un professionnel de santé.
        </p>
      </div>


      {/* Accéder à l'inscription */}
      <button
        className="btn"
        onClick={() => {
          setAuthMode('up')
          go(2)
        }}
      >
        Commencer
      </button>

      {/* Accéder à la connexion */}
      <button
        className="btn o"
        onClick={() => {
          setAuthMode('in')
          go(2)
        }}
      >
        Se connecter
      </button>

    </section>
  )
}
