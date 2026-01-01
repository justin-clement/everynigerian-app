import { useParams } from "react-router-dom";
import styles from "../styling/article.module.css"
import { LuCircleArrowLeft as BackArrow, 
    LuVolume2 as ReadAloud
 } from "react-icons/lu"
import axios from 'axios' 

function Article() {

    const [details, setDetails] = useState({
        imageSrc: null,
        articleText: null
    })

    const { title } = useParams();

    const fetchArticle = async () => {
        const url = `http://localhost:8000/article/${title}`;

        try {
            const { data } = await axios.get(url);
            if (data.status) {
                setDetails({
                    imageSrc: data.src, 
                    articleText: data.text
                })
            } else {
                console.error("Article could not be fetched from server.")
            }
        } catch(error) {
            console.error(`An error occured: ${error}`)
        }
    };


    return (
        <>
            <div className={styles.pageContainer}>
                <div className={styles.iconContainer}>
                    <BackArrow size={30} />
                    <ReadAloud size={30} />
                </div>

                <h2 className={styles.title}>{title}</h2>

                <div className={styles.imageContainer}>
                    <img className={styles.image} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRz42-wRb2RdNawXoPyu6rKDd7jMqlDzHGoFQ&s" />
                    <p><i>Map of Ngeria, showing all 36 states and the capital, Abuja</i></p>
                </div>


                    <p className={styles.paragraph}>
                    Nigeria is a country in West Africa. More than 200 million people live in this country, making it 
                    the most populated country in not only West Africa, but in all of Africa. 
                    Nigeria is home to more than 250 tribes and ethnic groups and over 500 languages exist 
                    in the country, making Nigeria one of the most diverse countries in the world.
                    </p>

                    <p className={styles.paragraph}>
                    The land that is now Nigeria has a long history, with ancient cultures like the Nok 
                    and powerful kingdoms such as the Oyo, Benin, Kanem-Bornu, among others, once existing in the region. 
                    When the Europeans partitioned Africa, deciding who would control which areas of the continent, 
                    the area that would come to be known as Nigeria fell to the Kinghdom of Great Britain, and in 1914, 
                    the British joined the northern and southern regions into one entity, 
                    forming the complete land area of Nigeria as we know it today. 
                    Nigeria gained independence from British rule on October 1, 1960.
                    </p>

                    <p className={styles.paragraph}>
                    Nigeria is a federal republic with 36 states and the Federal Capital Territory, Abuja. 
                    The states are further divided into 774 local government areas, which is meant to help bring government services 
                    closer to the people.
                    </p>

                    <p className={styles.paragraph}>
                    Nigeria has the largest economy in Africa. The country's wealth comes from oil and gas, farming, telecommunications, 
                    and a fast-growing technology industry. Even though Nigeria faces challenges like corruption and poor infrastructure, 
                    it remains one of the most important countries in Africa.
                    </p>

                    <p className={styles.paragraph}>
                    The country is rich in culture and creativity. It is famous for its literature, Nollywood movies, 
                    Afrobeat music, fashion, food, and sports. 
                    Festivals and traditions across the country show the energy and resilience of Nigerians, 
                    making the nation a leader in African identity and global culture.
                    </p>

            </div>
        </>
    )
};

export default Article;