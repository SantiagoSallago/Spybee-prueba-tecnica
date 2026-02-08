import styles from "./Menu.module.css";

interface Props {
  onSelect: (value: string) => void;
}

export default function Menu({ onSelect }: Props) {
  return (
    <div className={styles.menu}>
      <ul className={styles.ul}>
        <li onClick={() => onSelect("title")} className={styles.li}>Alfabético</li>
        <li onClick={() => onSelect("incidents")} className={styles.li}>Incidencias</li>
        <li onClick={() => onSelect("rfi")} className={styles.li}>RFI</li>
        <li onClick={() => onSelect("tareas")} className={styles.li}>Tareas</li>
      </ul>
    </div>
  );
}