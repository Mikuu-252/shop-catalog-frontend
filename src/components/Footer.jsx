import styles from './Footer.module.css'

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.content}>
                <p>© 2026 MójSklep.pl</p>
                <div className={styles.links}>
                    <a href="#regulamin">Regulamin</a>
                    <a href="#polityka">Polityka prywatności</a>
                    <a href="#kontakt">Kontakt</a>
                </div>
            </div>
        </footer>
    )
}