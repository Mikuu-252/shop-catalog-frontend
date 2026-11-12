import styles from './Sidebar.module.css'

export default function Sidebar() {
    return (
    <aside className={styles.sidebar}>
        <h3 className={styles.title}>Kategorie</h3>
        <ul className={styles.list}>
            <li><a href="#narzedzia">Narzędzia ręczne</a></li>
            <li><a href="#elektronarzedzia">Elektronarzędzia</a></li>
            <li><a href="#ogrod">Ogród i dom</a></li>
            <li><a href="#bhp">Artykuły BHP</a></li>
        </ul>
    </aside>
    )
}