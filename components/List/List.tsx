import Items from "../Items/Items"
import styles from './List.module.css'

interface Props {
    sortBy: string;
}

const List = ({sortBy}: Props) => {
    return (
        <div className={styles.contenedor}>
            <ol className={styles.list}>
                <li className={styles.spacetitle}>Proyecto</li>
                <li className={styles.spaceplan}>Plan</li>
                <li className={styles.spacestatus}>Estado</li>
                <li className={styles.spaceuser}>Equipo</li>
                <li className={styles.spaceitems}>Items por vencer</li>
            </ol>
                <Items sortBy={sortBy}/>
        </div>
    )
}

export default List;