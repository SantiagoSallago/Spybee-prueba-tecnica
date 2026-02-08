"use client";

import { useProjectStore } from "@/store/projects";
import styles from "./SearchBar.module.css";

export default function SearchBar() {
  const { search, setSearch } = useProjectStore();

  return (
    <input className={styles.input}
      type="text"
      placeholder="Buscar proyecto..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    
    />
  );
}