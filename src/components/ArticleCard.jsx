import styles from '../styling/articlecard.module.css';

function ArticleCard({ src, title }) {

    return (
        <div className={styles.card}>
            <img src={src} alt={title} />
            <h4>{title}</h4>
        </div>
    )
}

export default ArticleCard;