import { Link } from 'react-router-dom';
import styles from './Header.module.css';

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.content}>
                <Link to="/" className={styles.logo}>
                    <span>MójSklep</span>.pl
                </Link>

                <nav className={styles.nav}>
                    <Link to="/">Strona główna</Link>
                    <Link to="/katalog">Katalog</Link>
                    <Link to="/informacje">Informacje</Link>
                </nav>
            </div>
        </header>
    )
}