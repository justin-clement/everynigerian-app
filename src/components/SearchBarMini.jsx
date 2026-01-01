import styles from '../styling/searchbarmini.module.css'

function searchBarMini({ placeholder }) {

    return (
        <div className={styles.searchBar}>
            <input placeholder={placeholder} />
            <button className={styles.searchButton}>Search</button>
        </div>
    )
}

export default searchBarMini;