import styles from "../styling/homepage.module.css"
import EveryNigerianHeader from "../components/EveryNigerianHeader";
import RandomCard from "../components/RandomCard";

function Homepage() {
    

    const openKnowAbout = () => {

    }

    return (
        <>
            <div className={styles.pageContainer}>
                <EveryNigerianHeader />
                <br />

                <div className={styles.heroSection}>
                    <h1>Know About Nigeria & Beyond</h1>
                    <p>EveryNigerian is the information hub for Nigerians to 
                        learn about Nigeria and the world at large, in their 
                        indigenous languages.</p>
                </div>
                <br />

                <div className={styles.buttonsContainer}>
                    <button className={styles.buttonNigeria}>Learn About Nigeria</button>
                    <button className={styles.buttonWorld}>Learn About the World</button>
                </div>
                <br />

                <div className={styles.randomSection}>
                    <p>Random Article About Nigeria</p>
                    <RandomCard 
                    title='Some Naija Article'
                    excerpt='Nigeria is a very wonderful country...'
                    articleType='ng' />
                    <br />

                    <p>Random Article About the World</p>
                    <RandomCard 
                    title='Some World Article'
                    excerpt='The world is a very big place...'
                    articleType='w' />
                    <br />
                </div>

                <div className={styles.g2sSection}>
                    <h2>Go 2 School</h2>
                    <p>Go2School is an education and learning service built 
                        as an online school. Our target is to bring access to high 
                        quality basic education to students of different classes or age range. 
                        For instance, in remote settlements with limited access to schools, 
                        a classroom or even a teacher, our Go2School scheme provides a 
                        comprehensive path of knowledge and study, covering Primary 1 to Primary 6 levels. 
                        We also offfer adult education for all our classes.   
                    </p>
                    <button className={styles.g2sbutton}>SEE HOW IT WORKS</button>
                </div>
                <br />

                <div className={styles.footerArea}>
                    <ul>
                        <li>Get in Touch</li>
                        <li>Our Approach to Education</li>
                    </ul>
                    <p>everynigerian (c) 2025 Haku Clement</p>
                </div>
            </div>
        </>
    )

}

export default Homepage;