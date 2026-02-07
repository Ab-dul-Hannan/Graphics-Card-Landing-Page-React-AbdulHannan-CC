import React from 'react'
import styles from './header.module.css'
import {Gpu, ArrowUpRight} from 'lucide-react'

const Header = () => {
  return (
    <div className={styles.header}>
        <div className={styles.headerlogo}><Gpu />Graphics Card</div>
        <div className={styles.headernav}>
            <p className={styles.para}>&copy; 2026 Abdul Hannan. All rights Reserved</p>
            <a target='_blank' href='https://www.linkedin.com/in/abdul-hannan-929a762b8/' className={styles.btn}>LinkedIn <ArrowUpRight size={20} /></a>
        </div>
    </div>
  )
}

export default Header