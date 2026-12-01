import Icon from './Icon.jsx'
import { NAV } from '../data.js'
import { useApp } from '../context/AppContext.jsx'

// Barre de navigation principale de l'application
export default function BottomNav() {

  // Récupérer l'écran actuel et la fonction de navigation
  const { screen, go } = useApp()

  return (
    <nav className="on" aria-label="Navigation principale">

      {/* Parcourir les éléments du menu */}
      {NAV.map(([id, label, icon]) => (

        <button
          key={id}

          // Ajouter la classe "on" au bouton de la page active
          className={screen === id ? 'on' : ''}

          // Changer de page lors du clic
          onClick={() => go(id)}
        >
          {/* Afficher l'icône et le nom de la page */}
          <Icon name={icon} />
          {label}
        </button>
      ))}

    </nav>
  )
}
