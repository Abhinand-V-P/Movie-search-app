import { useRef } from 'react'
import styles from './Nav.module.css'
export default function Nav({setMovie}){
    const MovieName = useRef()
    let movie = () =>{
        setMovie(MovieName.current.value)
        MovieName.current.value = ''
    }
    let handleSubmit = (e) =>{
        if(e.key === 'Enter'){
            movie()
        }
    }
    return(
        <div className={styles.container}>
            <p className={styles.logo}><span>M</span>ovix</p>
            <div className={styles.inputBox}>
                <input ref={MovieName} type="text" name="" id="" placeholder="Search Movie..." onKeyDown={handleSubmit}/>
                <button onClick={movie}>Search</button>
            </div>
        </div>
    )
}