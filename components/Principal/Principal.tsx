import styles from './Principal.module.css';
import Image from 'next/image'
import iconFilter from '../../public/sort-down.svg'
import iconList from '../../public/list.png'
import iconMenu from '../../public/menu.png'
import iconLocation from '../../public/location.png'
import more from '../../public/plus-sign.png'
import List from '../List/List';
import ProjectMap from '../ProjectMap/ProjectMap';
import SearchBar from '../Search/SearchBar';
import { useState } from 'react';
import Menu from '../Menu/Menu';
import { useProjectStore } from "@/store/projects";
import Info from '../Info/Info';

const Principal = () => {
    const [showMenu, setShowMenu] = useState(false);
    const [sortBy, setSortBy] = useState("title");
    const [showMap, setShowMap] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const { projects } = useProjectStore();

    return (
        <>
            <div className={styles.home_menu}>
                <div className={styles.contenedor}>
                    <div className={styles.home_text}>
                        <h1 className={styles.h1}>
                            Mis Proyectos
                        </h1>
                        <p className={styles.p}>
                            {projects.length} proyectos
                        </p>
                    </div>

                    <div className={styles.menu}>
                        <div className={styles.flex}>
                            <div className={styles.icon_filter}>

                                <button className={styles.button_filter}>
                                    <Image src={iconFilter} alt="filter" className={styles.img} />
                                </button>
                            </div>
                            <div className={styles.icons_home}>
                                <button className={styles.button} onClick={() => setShowMenu(!showMenu)}>
                                    <Image src={iconList} alt="list" className={styles.img} />
                                </button>
                                {showMenu && (
                                    <Menu
                                        onSelect={(value) => {
                                            setSortBy(value);
                                            setShowMenu(false);
                                        }}
                                    />
                                )}

                                <button className={styles.button}>
                                    <Image src={iconMenu} alt="menu" className={styles.img} />
                                </button>

                                <button className={styles.button} onClick={() => setShowMap(!showMap)}>
                                    <Image src={iconLocation} alt="location" className={styles.img} />
                                </button>
                            </div>
                            <div className={styles.contenedor_search_button}>
                                <div className={styles.cont_button}>
                                    <SearchBar />
                                </div>
                                <div className={styles.cont_button}>
                                    <button className={styles.button_create}><Image src={more} alt="create project" className={styles.img_button} /> <span className={styles.spanbutton}>Crear Proyecto</span> </button>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
                {showMap && (
                    <div className={styles.map_wrapper}>

                        <ProjectMap showMap={showMap} />

                    </div>
                )}
                {/* <div>


                    <button onClick={() => setShowModal(true)}> - </button>

                    {
                        showModal && <Info />
                    }
                </div> */}

                <List sortBy={sortBy} />

            </div>
        </>
    );
}

export default Principal;