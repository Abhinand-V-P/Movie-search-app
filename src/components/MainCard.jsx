import styles from './MainCard.module.css'
export default function MainCard({details}){
    return(
        <div className={styles.container}>
            <div className={styles.imgSection}>
                <img src={details.Poster} alt="" />
            </div>
            <div className={styles.detailSection}>
                <h2>{details.Title}</h2>
                <span>
                    <p>{details.Year}</p>
                    <p>{details.Rated}</p>
                    <p>{details.Runtime}</p>
                    <p>{details.Genre}</p>
                </span>
                <span>
                    <b className={styles.starSym}>&#9733;</b>
                    <b>{details.Ratings?.[0]?.Value}</b>
                </span>
                <div className={styles.plot}>
                    <p className={styles.plotTitle}>Plot</p>
                    <p className={styles.details}>{details.Plot}</p>
                </div>
                <div className={styles.casting}>
                    <div>
                        <span>Director:</span>
                        <p>{details.Director}</p>
                    </div>
                    <div>
                        <span>Actors:</span>
                        <p>{details.Actors}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}