"use client";

import { useState } from "react";
import { useProjectStore } from "@/store/projects";
import styles from "./Items.module.css";

interface Props {
  sortBy: string;
}

export const Items = ({ sortBy }: Props) => {
  const { projects, search, setSelectedProject } = useProjectStore();
  const [page, setPage] = useState(1);

  const itemsPerPage = 10;

  // filtro
  const filtered = projects.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  // orden dinámico
  const sorted = [...filtered].sort((a, b) => {
    const countIncidentsA = a.incidents.filter((i) => i.item === "incidents").length;
    const countIncidentsB = b.incidents.filter((i) => i.item === "incidents").length;

    const countRfiA = a.incidents.filter((i) => i.item === "rfi").length;
    const countRfiB = b.incidents.filter((i) => i.item === "rfi").length;

    const countTasksA = a.incidents.filter((i) => i.item === "task").length;
    const countTasksB = b.incidents.filter((i) => i.item === "task").length;

    switch (sortBy) {
      case "title":
        return a.title.localeCompare(b.title);
      case "incidents":
        return countIncidentsB - countIncidentsA;
      case "rfi":
        return countRfiB - countRfiA;
      case "tareas":
        return countTasksB - countTasksA;
      default:
        return 0;
    }
  });

  // paginación
  const totalPages = Math.ceil(sorted.length / itemsPerPage);
  const start = (page - 1) * itemsPerPage;
  const paginated = sorted.slice(start, start + itemsPerPage);

  return (
    <div className={styles.contenedor}>
      {paginated.map((p) => (
        <ol
          key={p._id}
          className={styles.items}
          onClick={() => setSelectedProject(p)}
        >
          <li className={styles.spacetitle}>{p.title}</li>
          <li
            className={`${styles.spaceplan} ${p.projectPlanData.plan === "big"
              ? styles.big
              : p.projectPlanData.plan === "small"
                ? styles.small
                : ""
              }`}
          >
            {p.projectPlanData.plan}
          </li>
          <li
            className={`${styles.spacestatus} `}
          >
            <span className={p.status === "active"
              ? styles.active
              : p.status === "suspended"
                ? styles.suspended
                : styles.inactive
              }>
              {p.status}
            </span>
          </li>
          <li className={styles.spaceuser}>{p.users[0].name}</li>
          <li className={styles.spaceitems}>
            {p.incidents.filter((i) => i.item === "incidents").length} Incidencias |{" "}
            {p.incidents.filter((i) => i.item === "rfi").length} RFI |{" "}
            {p.incidents.filter((i) => i.item === "task").length} Tareas
          </li>
        </ol>
      ))}

      {/* paginador */}
      <div className={styles.pagination}>
        <button className={styles.pagination_button} disabled={page === 1} onClick={() => setPage(page - 1)}>
          Anterior
        </button>
        <span className={styles.span} >
          Página {page} de {totalPages}
        </span>
        <button className={styles.pagination_button} disabled={page === totalPages} onClick={() => setPage(page + 1)}>
          Siguiente
        </button>
      </div>
    </div>
  );
};

export default Items;