import styles from './Layout.module.css';
import Header from './Header';
import Sidebar from './Sidebar';
import Main from './Main';
import Footer from './Footer';

export default function Layout() {
    return (
        <div className={styles.container}>
            
            <Header />

            <div className={styles.body}>
                <Sidebar />
                <Main />
            </div>
            
            <Footer />
        </div>
    );
}