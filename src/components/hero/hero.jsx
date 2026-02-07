import React from 'react'
import styles from './hero.module.css'
import herocard from '../../assets/images/herocardimgresized.png'
import { Snowflake, Zap, VolumeX } from 'lucide-react'

const Hero = () => {
    return (
        <div className={styles.hero}>
            <div className={styles.banner}>
                <div className={styles.p1}>Built For Extreme Visuals & Silent Strength</div>
                <div className={styles.p2}>
                    <p className={styles.p}>Frost Core</p>
                    <img className={styles.herocardimg} src={herocard} alt="" />
                </div>
            </div>
            {/* Specs */}
            <div className={styles.specs}>
                <div className={styles.specsInner}>
                    <div className={styles.specBox}>
                        <Snowflake size={32} color='#1c1f24' className={styles.icon}/>
                        <h4>Liquid Cooling</h4>
                        <p>Ultra-low temps</p>
                    </div>

                    <div className={styles.specBox}>
                        <Zap size={32} color='#1c1f24'className={styles.icon}/>
                        <h4>High Performance</h4>
                        <p>Next-gen power</p>
                    </div>

                    <div className={styles.specBox}>
                        <VolumeX size={32} color='#1c1f24' className={styles.icon}/>
                        <h4>Silent Build</h4>
                        <p>No noise</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero