import { useState, useEffect, useRef } from 'react'
import L from 'leaflet'
import { CAR } from '../data.js'
import { useApp } from '../context/AppContext.jsx'

// Composant qui affiche la carte des caravanes
function CaravanMap({ selected, onSelect }) {

  // Références vers la carte et ses marqueurs
  const mapElement = useRef(null)
  const map = useRef(null)
  const markers = useRef([])

  // Créer la carte une seule fois
  useEffect(() => {

    // Initialiser la carte centrée sur la Tunisie
    map.current = L.map(mapElement.current, {
      scrollWheelZoom: false
    }).setView([35.4, 10.4], 7)

    // Ajouter les cartes OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; contributeurs OpenStreetMap'
    }).addTo(map.current)

    // Ajouter un marqueur pour chaque ville
    markers.current = CAR.map((city, i) => {

      return L.circleMarker([city.lat, city.lng], {
        radius: 10,
        color: '#fff',
        weight: 2,
        fillColor: '#C2185B',
        fillOpacity: 1
      })
        .addTo(map.current)
        .bindTooltip(city.c, {
          permanent: true,
          direction: 'bottom'
        })
        .on('click', () => onSelect(i))
    })

    // Supprimer la carte lorsque le composant disparaît
    return () => {
      map.current.remove()
      map.current = null
    }

  }, [])

  // Mettre à jour le marqueur et la position de la carte
  useEffect(() => {

    markers.current.forEach((marker, i) => {
      marker.setStyle({
        radius: selected === i ? 14 : 10
      })
    })

    // Zoomer sur la ville sélectionnée
    if (selected >= 0 && map.current) {
      map.current.flyTo(
        [CAR[selected].lat, CAR[selected].lng],
        9,
        { duration: 0.6 }
      )
    }

  }, [selected])

  return (
    <div
      ref={mapElement}
      role="region"
      aria-label="Carte des caravanes"
      style={{ height: 240, width: '100%' }}
    />
  )
}


// Page principale des caravanes médicales
export default function Caravan() {

  // Récupérer les fonctions du contexte
  const { addEvent, toast } = useApp()

  // Stocker l'indice de la ville sélectionnée
  const [selected, setSelected] = useState(-1)

  return (
    <section className="scr on">

      <h1>Caravane médicale</h1>
      <p className="mu">Villes desservies par la caravane</p>

      {/* Afficher la carte */}
      <div
        className="card"
        style={{
          padding: 0,
          overflow: 'hidden',
          marginTop: 10
        }}
      >
        <CaravanMap
          selected={selected}
          onSelect={setSelected}
        />
      </div>


      {/* Afficher la liste des villes */}
      <div style={{ marginTop: 12 }}>

        {CAR.map((city, i) => (

          <div
            key={city.c}
            className="card"
            style={
              selected === i
                ? { outline: '2px solid var(--rose)' }
                : undefined
            }
          >

            {/* Nom de la ville */}
            <h3>
              {city.c}
              {city.l && ' · ' + city.l}
            </h3>

            {/* Date et heure de la caravane */}
            <p className="mu">
              {city.d
                ? city.d + (city.h ? ' · ' + city.h : '')
                : 'Date à confirmer'}
            </p>

            {/* Afficher les détails de la ville sélectionnée */}
            {selected === i && (
              <>

                {/* Numéro de contact */}
                {city.tel && (
                  <p className="mu" style={{ marginTop: 6 }}>
                    Contact : {city.tel}
                  </p>
                )}

                {/* Ouvrir l'itinéraire dans Google Maps */}
                <a
                  className="btn o"
                  style={{
                    minHeight: 44,
                    textAlign: 'center',
                    lineHeight: '44px',
                    textDecoration: 'none'
                  }}
                  href={`https://www.google.com/maps/dir/?api=1&destination=${city.lat},${city.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Itinéraire
                </a>

                {/* Ajouter la caravane à l'agenda si une date existe */}
                {city.day && (
                  <button
                    className="btn o"
                    style={{ minHeight: 44 }}
                    onClick={() => {
                      addEvent({
                        d: city.day,
                        h: '09:00',
                        t: 'Caravane – ' + city.c,
                        k: 'Rendez-vous'
                      })

                      toast('Ajouté à votre agenda.')
                    }}
                  >
                    Ajouter à mon agenda
                  </button>
                )}

              </>
            )}

            {/* Afficher ou masquer les détails */}
            <button
              className="btn"
              style={{ minHeight: 44 }}
              onClick={() =>
                setSelected(selected === i ? -1 : i)
              }
            >
              {selected === i ? 'Masquer' : 'Voir les détails'}
            </button>

          </div>
        ))}

      </div>
    </section>
  )
}
