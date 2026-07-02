import {CircleAlert} from 'lucide-react'
import styles from './ErrorHandling.module.css'
export default function ErrorHandling({err}){
    return(
        <div className={styles.container}>
            <CircleAlert size={180}/>
            <h2 className={styles.errMsg}>{err}</h2>
        </div>
    )
}