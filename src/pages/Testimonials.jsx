import Icon from '../components/Icon.jsx'
import { TESTIMONIALS } from '../data.js'
import { useApp } from '../context/AppContext.jsx'

// Page des témoignages et du soutien psychologique
export default function Testimonials() {

  // Récupérer la fonction qui ouvre une fenêtre
  const { openSheet } = useApp()

  return (
    <section className="scr on">

      <h1>Témoignages et soutien</h1>

      {/* Liste des témoignages */}
      <h2>Histoires de femmes</h2>

      <div>

        {/* Message si aucun témoignage n'est disponible */}
        {TESTIMONIALS.length === 0 && (
          <p className="mu">
            Les témoignages seront publiés ici, avec le consentement
            des personnes concernées.
          </p>
        )}

        {/* Afficher les témoignages disponibles */}
        {TESTIMONIALS.map((t, i) => (

          <button
            key={t.id}
            className="vc"

            // Ouvrir le témoignage sélectionné
            onClick={() => openSheet({
              type: 'testimonial',
              t
            })}
          >

            {/* Icône de lecture */}
            <div className={'th' + (i % 2 ? ' v' : '')}>
              <Icon name="play" />
            </div>

            {/* Informations du témoignage */}
            <div>
              <h3>« {t.title} »</h3>
              <p className="mu">
                {t.name} · publié avec consentement
              </p>
            </div>

          </button>
        ))}

      </div>


      {/* Espace de soutien psychologique */}
      <div className="card" style={{ background: 'var(--pas)' }}>

        <h3>Espace de soutien psychologique</h3>

        <p className="mu" style={{ marginTop: 6 }}>
          Vous n’êtes pas seule. Vous pouvez demander à être mise
          en contact avec un professionnel qualifié.
          La réponse n’est pas garantie immédiatement.
        </p>

        {/* Ouvrir le formulaire de demande d'accompagnement */}
        <button
          className="btn"
          onClick={() => openSheet({ type: 'support' })}
        >
          Demander un accompagnement
        </button>

      </div>


      {/* Information en cas d'urgence */}
      <p className="mu">
        En cas d’urgence, appelez le 190.
        Cette application n’est pas un service d’urgence.
      </p>

    </section>
  )
}
