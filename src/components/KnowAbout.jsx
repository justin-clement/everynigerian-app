import { useState } from 'react'
import styles from '../styling/knowabout.module.css'
import searchBarMini from './SearchBarMini'

function KnowAbout({ section }) {

    const [scope, setScope] = useState(section)

    return (
        <>
            <div className={styles.pageContainer}>
                <div className={styles.nigeriaContainer}>
                    <h2>Know Nigeria</h2>

                    <h3>As a Country</h3>
                    <div className={styles.displayArea}></div>

                    <h3>As a People</h3>
                    <div className={styles.displayArea}></div>

                    <h3>As a Place</h3>
                    <div className={styles.displayArea}></div>
                </div>

                <div className={styles.worldContainer}>
                    <h2>Learn About the World</h2>

                    <h3>Countries</h3>
                    <div className={styles.displayArea}></div>
                    <searchBarMini placeholder='Search country by name, eg. America, England, Brazil...' />

                    <h3>Our Natural Environment</h3>
                    <div className={styles.displayArea}></div>
                </div>
                
            </div>
        </>
    )
}

export default KnowAbout;