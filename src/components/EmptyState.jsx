import styles from './EmptyState.module.css'
import {Clapperboard} from 'lucide-react'
export default function EmptyState(){
    return(
        <div className={styles.container}>
            <Clapperboard size={180} className={styles.clapperboard}/>
            <h2>Search for a Movie</h2>
            <p>find detailed information about your favourite movies.</p>
            <div className={styles.msgToUser}>
                <p>Note: The Spelling of the movie name should be correct <br/> otherwise it returns '<span>Movie Not Available</span>' or empty card</p>
            </div>
        </div>
    )
}