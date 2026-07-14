import { useState } from 'react'

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#services', label: 'Services' },
  { href: '#shop', label: 'Shop' },
  { href: '#about', label: 'About' },
  { href: '#reviews', label: 'Reviews' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="header">
      <div className="wrap header__inner">
        <a href="#top" className="wordmark" onClick={close} aria-label="STITCHLAB home">
          STITCHLAB<span className="dot" aria-hidden="true" />
        </a>

        <nav className={`nav${open ? ' nav--open' : ''}`} aria-label="Primary">
          <ul className="nav__links">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={close}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#quote" className="btn btn-grad" onClick={close}>
            Get a quote
          </a>
        </nav>

        <button
          className="nav__toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}
