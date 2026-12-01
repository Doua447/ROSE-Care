// ---------- IMPORTS ----------
// Outils React : useState = mémoire du composant, useEffect = action après affichage, useRef = repère sur un élément
import { useEffect, useRef, useState } from 'react'
import Icon from '../components/Icon.jsx'            // icônes (cœur, envoyer)
import { QR } from '../data.js'                      // questions rapides (boutons)
import { useApp } from '../context/AppContext.jsx'   // données et fonctions partagées de l'app

// ---------- RÈGLES DE DÉTECTION ----------
// Chaque ligne = [lettre du sujet, motif à chercher dans le message].
// Langues : français, darija (lettres latines) et arabe.
// L'ordre compte : la première règle qui correspond gagne.
const RULES = [
  // x = demande de diagnostic ou de traitement (on ne répond pas, on oriente vers un médecin)
  ['x', /diagnos|ai[- ]je un cancer|traitement pour|3andi (cancer|sartan)|عندي سرطان|تشخيص|علاج/],
  // p = prévention
  ['p', /pr[ée]v|[ée]viter|نتجنب|نتفادى|وقاية|الوقاية|نقي|نوقى/],
  // d = dépistage (mammographie, échographie, examens)
  ['d', /d[ée]pist|mammo|[ée]chograph|examen|ta7lil|فحص|كشف|ماموغراف|ماموغرافيا|أشعة|اشعة/],
  // s = signes et symptômes (boule, douleur, rougeur...)
  ['s', /signe|boule|douleur|sympt|rougeur|[ée]coulement|3alama|3alamet|waja3|waj3|kora|7amra|hamra|علامة|علامات|كتلة|وجع|ألم|الم|احمرار|إفراز/],
  // c = caravane médicale
  ['c', /caravan|karavan|mamo ?life|clinique mobile|قافلة|القافلة/],
  // r = rendez-vous, rappels, agenda
  ['r', /rendez|rdv|rappel|agenda|m[ée]dicament|maw3ed|mawid|موعد|مواعيد|تذكير|دواء/]
]

// Cherche le sujet du message : retourne la lettre de la première règle qui correspond.
function detectIntent(l) {
  for (const [k, re] of RULES) if (re.test(l)) return k
  return 'x' // aucune règle trouvée : réponse par défaut (pas de diagnostic, voir un médecin)
}

// ---------- COMPOSANT PRINCIPAL ----------
export default function Chat() {
  // Données et fonctions partagées :
  // messages = liste des messages, sendUser = ajoute un message de l'utilisatrice,
  // reply = ajoute la réponse du bot, go = change d'écran, setCat = choisit une catégorie de vidéos
  const { messages, sendUser, reply, go, setCat } = useApp()

  const [text, setText] = useState('')   // ce que l'utilisatrice est en train d'écrire
  const endRef = useRef(null)            // repère placé tout en bas de la liste des messages

  // À chaque nouveau message, on fait défiler vers le bas pour voir le dernier
  useEffect(() => { endRef.current?.scrollIntoView() }, [messages])

  // Quand on envoie le formulaire (bouton Envoyer ou touche Entrée)
  const submit = e => {
    e.preventDefault()                    // empêche le rechargement de la page
    const t = text.trim()                 // enlève les espaces inutiles
    if (!t) return                        // message vide : on ne fait rien
    sendUser(t)                           // affiche le message de l'utilisatrice
    setText('')                           // vide le champ de saisie
    reply(detectIntent(t.toLowerCase()))  // trouve le sujet et affiche la réponse du bot
  }

  return (
    <section className="scr full on" style={{ padding: 0 }}>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>

        {/* ----- En-tête rose : icône + nom du bot ----- */}
        <div className="sb" style={{ background: 'var(--rose)', color: 'var(--onrose)', padding: '30px 18px 16px', borderRadius: '0 0 24px 24px', justifyContent: 'flex-start' }}>
          <div className="th" style={{ width: 46, height: 46, borderRadius: 23, background: 'var(--onrose)', color: 'var(--rose)' }}><Icon name="heart" /></div>
          <div>
            <h3>ROSE Assistant</h3>
            <p style={{ fontSize: 12, opacity: 0.9 }}>Informations générales</p>
          </div>
        </div>

        {/* ----- Liste des messages (zone qui défile) ----- */}
        <div className="msgs" style={{ flex: 1, overflowY: 'auto', padding: '14px 18px' }}>
          {messages.map(m => (
            // classe "u" = message de l'utilisatrice (style et côté différents du bot)
            <div key={m.id} className={'m' + (m.u ? ' u' : '')}>
              {m.text}
              {/* Si la réponse contient un lien : m.a = [texte du lien, écran, catégorie] */}
              {m.a && (
                <a href="#" role="button" onClick={e => {
                  e.preventDefault()
                  if (m.a[2] != null) setCat(m.a[2])  // choisit la catégorie de vidéos si elle est indiquée
                  go(m.a[1])                          // ouvre l'écran demandé
                }}>{m.a[0]}</a>
              )}
            </div>
          ))}
          <div ref={endRef} /> {/* repère pour le défilement automatique */}
        </div>

        {/* ----- Zone du bas : questions rapides + saisie ----- */}
        <div style={{ padding: '0 18px' }}>

          {/* Boutons de questions rapides : la lettre k est connue, donc pas besoin de detectIntent */}
          <div className="row" style={{ flexWrap: 'nowrap', overflowX: 'auto', paddingBottom: 6 }}>
            {QR.map(([label, k]) => (
              <button key={k} type="button" className="chip" style={{ flex: 'none' }}
                onClick={() => { sendUser(label); reply(k) }}>{label}</button>
            ))}
          </div>

          {/* Formulaire : le champ est relié à la variable "text" */}
          <form className="row" style={{ flexWrap: 'nowrap', marginTop: 6 }} onSubmit={submit}>
            <input value={text} onChange={e => setText(e.target.value)} placeholder="Écrivez votre question… / اكتب سؤالك" aria-label="Votre question" style={{ margin: 0 }} />
            <button className="chip on" aria-label="Envoyer" style={{ width: 48, padding: 0 }}><Icon name="send" /></button>
          </form>

          {/* Avertissement : le bot ne remplace pas un médecin */}
          <p className="disc" style={{ marginBottom: 84 }}>Ce chatbot donne des informations générales, ne remplace pas une consultation médicale et ne réalise aucun diagnostic.</p>
        </div>
      </div>
    </section>
  )
}