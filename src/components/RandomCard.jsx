import { Link } from "react-router-dom";
import styles from "../styling/randomcard.module.css"


function RandomCard({ src, title, excerpt, articleType }) {

    return (
        <div className={styles.randomCard} style={{
            backgroundColor: articleType === 'ng' ? "darkgreen" : "cornflowerblue", 
            color: "white"
        }}>
            <img src={src} />
            <h3>{title}</h3>
            <p>{excerpt}</p>
            <Link to={`/article/${title}`}>Continue reading</Link>
        </div>
    )
};

export default RandomCard;