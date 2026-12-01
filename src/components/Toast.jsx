import { useApp } from '../context/AppContext.jsx'

// Composant qui affiche les messages de notification
export default function Toast() {

  // Récupérer le message depuis le contexte global
  const { toastMsg } = useApp()

  return (
    <div
      className="toast"
      role="status"

      // Afficher le message s'il existe, sinon le masquer
      style={{ display: toastMsg ? 'block' : 'none' }}
    >
      {toastMsg}
    </div>
  )
}
