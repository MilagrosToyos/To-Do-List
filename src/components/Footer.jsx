import { useState } from 'react'
import avatar from '../assets/avatar.webp'

export default function Footer() {
  // Se calcula una sola vez al cargar, no en cada render
  const [year] = useState(() => new Date().getFullYear())

  return (
    <footer className="site-footer">
      <img className="site-footer__avatar" src={avatar} alt="Mimit" />
      <p className="site-footer__text">
        <strong>Mimit productions</strong>
        <span>&copy; {year}. All rights reserved.</span>
      </p>
    </footer>
  )
}
