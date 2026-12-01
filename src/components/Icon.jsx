// Définition des formes des icônes (SVG)
export const IC = {
  home: 'M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z',
  play: 'M8 5l11 7-11 7z',
  chat: 'M4 5h16v11H9l-5 4z',
  cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  pin: 'M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11z',
  heart: 'M12 20s-8-5-8-11a4.5 4.5 0 018-2.5A4.5 4.5 0 0120 9c0 6-8 11-8 11z',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  send: 'M3 12L21 4l-6 16-3-7z',
  rose: 'M12 3c3 0 5 2 5 4.5 0 2-1.5 3.5-3 5.5l4 7-3 .5-3-5-3 5-3-.5 4-7C8.5 11 7 9.5 7 7.5 7 5 9 3 12 3z'
}

// Composant réutilisable pour afficher une icône
export default function Icon({ name, size }) {
  return (
    <svg
      className="i"
      viewBox="0 0 24 24"
      aria-hidden="true"

      // Modifier la taille uniquement si elle est fournie
      style={size ? { width: size, height: size } : undefined}
    >
      {/* Dessiner l'icône correspondant au nom reçu */}
      <path d={IC[name]} />
    </svg>
  )
}
