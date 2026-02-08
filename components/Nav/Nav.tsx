import icon from '../../public/icon.png'
import styles from './Nav.module.css'
import Image from 'next/image';
import user from '../../public/user.png'
import down from '../../public/down.png'

const Nav = () => {
    return (
        <nav className={styles.nav}>
            <div className={styles.contenedor}>
                <Image src={icon} alt="logo" className={styles.logo}/>
            </div>
            <div className={styles.userdata}>
                <div className={styles.imguserdata}>
                    <Image src={user} alt='user' className={styles.img}/>
                </div>
                <div className={styles.contenedor_texto}>
                    <h3 className={styles.h3}>Nombre</h3>
                    <p className={styles.p}>Administrador</p>
                </div>
                <div className={styles.imguserdata}>
                    <Image src={down} alt='down' className={styles.img}/>
                </div>
            </div>
        </nav>
    );
}
export default Nav;