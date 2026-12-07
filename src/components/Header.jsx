import { Link, useLocation } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'

export default function Header() {
  const { pathname } = useLocation()
  const showBack = pathname !== '/'

  return (
    <header className="site-header">
      <div className="brand">
        {showBack && (
          <Link className="brand__back" to="/" aria-label="Back to home">
            <FontAwesomeIcon icon={faArrowLeft} />
          </Link>
        )}
        <img className="brand__logo" src="/w_icon_list.png" alt="" />
        <span className="brand__name">To Do List</span>
      </div>
    </header>
  )
}
