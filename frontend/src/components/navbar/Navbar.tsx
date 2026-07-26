import React from 'react'
import { NavLink } from 'react-router-dom'
import styles from './Navbar.module.css'

const Navbar: React.FC = () => {
  return (
    <header className={styles.header}>
      <h2>Tra cứu điểm thi THPT Quốc gia 2024</h2>
      <nav className={styles.nav}>
        <NavLink to="/" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink} end>Tra cứu điểm</NavLink>
        <NavLink to="/pho-diem" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}>Phổ điểm</NavLink>
        <NavLink to="/top-10" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}>Top 10</NavLink>
      </nav>
    </header>
  )
}

export default Navbar
