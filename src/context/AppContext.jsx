
// Importation des outils React
import { createContext, useContext, useState, useRef } from 'react'
import { V, INITIAL_EVENTS, AN } from '../data.js'


// ==========================================
// Création du contexte global
// ==========================================

// Permet de partager les données entre les composants
const Ctx = createContext(null)

// Hook pour utiliser le contexte dans les composants
export const useApp = () => useContext(Ctx)


// ==========================================
// Fournisseur du contexte global
// ==========================================

export function AppProvider({ children }) {

  // ---- Navigation et utilisateur ----

  const [screen, setScreen] = useState(1)
  const [authMode, setAuthMode] = useState('up')
  const [name, setName] = useState('Amira')

  // Changer de page
  const go = n => setScreen(n)


  // ---- Personnalisation des vidéos ----

  const [prefs, setPrefs] = useState({
    on: false,
    sc: {},
    seen: []
  })

  const [cat, setCat] = useState(-1)
  const [query, setQuery] = useState('')

  // Activer ou désactiver la personnalisation
  const togglePersonalization = () => {
    const next = !prefs.on

    setPrefs(p => ({ ...p, on: next }))

    toast(
      next
        ? 'Personnalisation activée. Vous pouvez la retirer à tout moment.'
        : 'Personnalisation désactivée.'
    )
  }

  // Effacer l'historique des vidéos consultées
  const clearHistory = () => {
    setPrefs(p => ({ ...p, sc: {}, seen: [] }))
    toast('Historique effacé.')
  }

  // Enregistrer une recherche et mettre à jour les préférences
  const runSearch = q => {
    setQuery(q)

    if (prefs.on && q) {
      const search = q.toLowerCase()

      setPrefs(p => {
        const sc = { ...p.sc }

        V.forEach(v => {
          v.tg.forEach(t => {
            if (search.includes(t) || t.includes(search)) {
              sc[t] = (sc[t] || 0) + 1
            }
          })
        })

        return { ...p, sc }
      })
    }
  }

  // Enregistrer la consultation ou le visionnage d'une vidéo
  const bump = (v, n, markSeen = false) => {
    if (!prefs.on) {
      toast('Personnalisation désactivée : rien n’est enregistré.')
      return
    }

    setPrefs(p => {
      const sc = { ...p.sc }

      v.tg.forEach(t => {
        sc[t] = (sc[t] || 0) + n
      })

      return {
        ...p,
        sc,
        seen: markSeen ? [...p.seen, v.id] : p.seen
      }
    })

    toast('Profil d’intérêt mis à jour : ' + v.tg[0] + ' +' + n)
  }


  // ---- Gestion de l'agenda ----

  const [events, setEvents] = useState(INITIAL_EVENTS)
  const [day, setDay] = useState(10)

  const [reminders, setReminders] = useState({
    eve: true,
    same: false
  })

  // Ajouter un rendez-vous
  const addEvent = ev => {
    setEvents(list => [
      ...list,
      { id: Date.now() + Math.random(), ...ev }
    ])
  }

  // Supprimer un rendez-vous
  const deleteEvent = id => {
    setEvents(list => list.filter(e => e.id !== id))
    toast('Rendez-vous annulé.')
  }


  // ---- Gestion des fenêtres (Sheets) ----

  const [sheet, setSheet] = useState(null)

  // Ouvrir une fenêtre
  const openSheet = s => setSheet(s)

  // Fermer la fenêtre
  const closeSheet = () => setSheet(null)


  // ---- Gestion des notifications (Toast) ----

  const [toastMsg, setToastMsg] = useState('')
  const toastTimer = useRef(null)

  // Afficher une notification pendant 2,6 secondes
  const toast = message => {
    setToastMsg(message)

    clearTimeout(toastTimer.current)

    toastTimer.current = setTimeout(() => {
      setToastMsg('')
    }, 2600)
  }


  // ---- Gestion du chatbot ----

  const [messages, setMessages] = useState([
    {
      id: 0,
      text: 'Bonjour ! Je suis ROSE Assistant. Comment puis-je vous accompagner aujourd’hui ?'
    }
  ])

  // Ajouter le message de l'utilisatrice
  const sendUser = text => {
    setMessages(list => [
      ...list,
      { id: Date.now() + Math.random(), text, u: true }
    ])
  }

  // Générer une réponse automatique selon le sujet
  const reply = k => {
    const answer = AN[k]

    setTimeout(() => {
      setMessages(list => [
        ...list,
        {
          id: Date.now() + Math.random(),
          text: answer[0],
          a: [answer[1], answer[2], answer[3]]
        }
      ])
    }, 500)
  }


  // ---- Regrouper toutes les données et fonctions ----

  const value = {
    // Navigation et utilisateur
    screen, go, authMode, setAuthMode, name, setName,

    // Vidéos et personnalisation
    prefs, togglePersonalization, clearHistory, runSearch, bump,
    cat, setCat, query, setQuery,

    // Agenda
    events, addEvent, deleteEvent,
    day, setDay, reminders, setReminders,

    // Fenêtres et notifications
    sheet, openSheet, closeSheet, toastMsg, toast,

    // Chatbot
    messages, sendUser, reply
  }

  // Rendre les données accessibles à tous les composants enfants
  return (
    <Ctx.Provider value={value}>
      {children}
    </Ctx.Provider>
  )
}
