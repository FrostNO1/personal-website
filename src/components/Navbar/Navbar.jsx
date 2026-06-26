import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      
      const sections = ['hero', 'stats', 'about', 'projects', 'skills']
      for (const id of sections.reverse()) {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 200) {
          setActiveSection(id)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { id: 'hero', label: '首页' },
    { id: 'about', label: '关于' },
    { id: 'projects', label: '项目' },
    { id: 'skills', label: '能力' },
  ]

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <div className={styles.logo} onClick={() => scrollTo('hero')}>
          <span className={styles.logoText}>YCY</span>
          <span className={styles.logoDot}>.</span>
        </div>
        
        <ul className={styles.navList}>
          {navItems.map(item => (
            <li key={item.id}>
              <button
                className={`${styles.navLink} ${activeSection === item.id ? styles.active : ''}`}
                onClick={() => scrollTo(item.id)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <button className={styles.contactBtn} onClick={() => scrollTo('about')}>
          联系我
        </button>
      </div>
    </nav>
  )
}

export default Navbar
