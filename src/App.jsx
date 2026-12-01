import { useEffect } from 'react'
import { useApp } from './context/AppContext.jsx'

// Importer les composants communs
import BottomNav from './components/BottomNav.jsx'
import Sheet from './components/Sheet.jsx'
import Toast from './components/Toast.jsx'

// Importer les différentes pages
import Welcome from './pages/Welcome.jsx'
import Auth from './pages/Auth.jsx'
import Home from './pages/Home.jsx'
import Videos from './pages/Videos.jsx'
import Chat from './pages/Chat.jsx'
import Calendar from './pages/Calendar.jsx'
import Caravan from './pages/Caravan.jsx'
import Testimonials from './pages/Testimonials.jsx'

// Associer chaque numéro à sa page
const SCREENS = {
  1: Welcome,
  2: Auth,
  3: Home,
  4: Videos,
  5: Chat,
  6: Calendar,
  7: Caravan,
  8: Testimonials
}

// Composant principal de l'application
export default function App() {

  // Récupérer le numéro de la page actuelle
  const { screen } = useApp()

  // Sélectionner le composant correspondant
  const Screen = SCREENS[screen] || Welcome

  // Remonter en haut de la page à chaque navigation
  useEffect(() => {
    document.querySelector('.scr')?.scrollTo(0, 0)
  }, [screen])

  return (
    <div className="phone">

      {/* Afficher la page actuelle */}
      <Screen />

      {/* Afficher la navigation après la connexion */}
      {screen >= 3 && <BottomNav />}

      {/* Fenêtres et notifications communes */}
      <Sheet />
      <Toast />

    </div>
  )
}
