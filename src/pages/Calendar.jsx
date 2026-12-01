import { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'

// Composant de gestion du calendrier et des rendez-vous
export default function Calendar() {

  // Récupérer les données et fonctions depuis le contexte global
  const {
    events, addEvent, deleteEvent,
    day, setDay, reminders, setReminders, toast
  } = useApp()

  // États des champs du formulaire
  const [title, setTitle] = useState('')
  const [time, setTime] = useState('09:00')
  const [kind, setKind] = useState('Rendez-vous')

  // Ajouter un rendez-vous
  const add = () => {
    const t = title.trim()

    // Vérifier que le titre n'est pas vide
    if (!t) {
      toast('Ajoutez un titre.')
      return
    }

    // Enregistrer le rendez-vous dans le contexte
    addEvent({ d: day, h: time, t, k: kind })

    // Vider le champ du titre
    setTitle('')
    toast('Ajouté à votre agenda.')
  }

  // Trier les rendez-vous par date puis par heure
  const sorted = [...events].sort(
    (a, b) => a.d - b.d || a.h.localeCompare(b.h)
  )

  return (
    <section className="scr on">

      <h1>Calendrier et rappels</h1>
      <p className="mu">Novembre 2026</p>

      {/* Calendrier mensuel */}
      <div className="card" style={{ marginTop: 10 }}>
        <div className="cal">

          {/* Jours de la semaine */}
          {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => (
            <b key={i}>{d}</b>
          ))}

          {/* Espaces avant le premier jour du mois */}
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i}></span>
          ))}

          {/* Afficher les 30 jours du mois */}
          {Array.from({ length: 30 }, (_, i) => i + 1).map(d => {

            // Vérifier si un rendez-vous existe ce jour
            const has = events.some(e => e.d === d)

            return (
              <button
                key={d}
                className={
                  'd' +
                  (day === d ? ' s' : '') +
                  (has ? ' e' : '')
                }
                aria-label={d + ' novembre'}
                onClick={() => setDay(d)}
              >
                {d}
              </button>
            )
          })}

        </div>
      </div>


      {/* Formulaire d'ajout d'un rendez-vous */}
      <div className="card">

        <h3>Ajouter le {day} novembre</h3>

        {/* Titre du rendez-vous */}
        <label htmlFor="et" style={{ display: 'block', marginTop: 8 }}>
          Titre
        </label>

        <input
          id="et"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Ex. Consultation, Médicament"
        />

        <div className="row">

          {/* Choisir l'heure */}
          <div style={{ flex: 1 }}>
            <label htmlFor="eh">Heure</label>
            <input
              id="eh"
              type="time"
              value={time}
              onChange={e => setTime(e.target.value)}
            />
          </div>

          {/* Choisir le type de rendez-vous */}
          <div style={{ flex: 1 }}>
            <label htmlFor="ek">Type</label>
            <select
              id="ek"
              value={kind}
              onChange={e => setKind(e.target.value)}
            >
              <option>Rendez-vous</option>
              <option>Médicament</option>
            </select>
          </div>

        </div>

        {/* Valider l'ajout */}
        <button className="btn" onClick={add}>
          Ajouter
        </button>

        <p className="mu" style={{ marginTop: 8 }}>
          Les rappels de médicament suivent votre prescription existante.
          ROSE Care ne modifie jamais un traitement.
        </p>

      </div>


      {/* Paramètres des rappels */}
      <div className="card">

        {/* Activer ou désactiver le rappel la veille */}
        <div className="sb">
          <h3>Rappel la veille</h3>

          <button
            className="sw"
            role="switch"
            aria-checked={reminders.eve}
            aria-label="Rappel la veille"
            onClick={() =>
              setReminders(r => ({ ...r, eve: !r.eve }))
            }
          />
        </div>

        {/* Activer ou désactiver le rappel le jour même */}
        <div className="sb" style={{ marginTop: 10 }}>
          <h3>Rappel le jour même</h3>

          <button
            className="sw"
            role="switch"
            aria-checked={reminders.same}
            aria-label="Rappel le jour même"
            onClick={() =>
              setReminders(r => ({ ...r, same: !r.same }))
            }
          />
        </div>

      </div>


      {/* Liste des prochains rendez-vous */}
      <h2>Prochains rendez-vous</h2>

      <div>
        {sorted.length ? (

          sorted.map(x => (
            <div key={x.id} className="card sb">

              {/* Informations du rendez-vous */}
              <div>
                <div className="tag">{x.k}</div>
                <h3>{x.t}</h3>
                <p className="mu">
                  {x.d} novembre · {x.h}
                </p>
              </div>

              {/* Annuler le rendez-vous */}
              <button
                className="chip"
                aria-label="Supprimer"
                onClick={() => deleteEvent(x.id)}
              >
                Annuler
              </button>

            </div>
          ))

        ) : (
          <p className="mu">Aucun rendez-vous.</p>
        )}
      </div>

    </section>
  )
}
