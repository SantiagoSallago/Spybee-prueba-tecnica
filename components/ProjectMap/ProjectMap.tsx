"use client";

import styles from './ProjectMap.module.css';
import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import { useProjectStore } from "@/store/projects";

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!;

export default function ProjectMap({ showMap }: { showMap: boolean }) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<mapboxgl.Marker[]>([]);
  const { projects, selectedProject } = useProjectStore();

  // Inicializar el mapa y renderizar markers al montarse
  useEffect(() => {
    if (!mapContainer.current || mapRef.current) return;

    mapRef.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v11",
      center: [0, 0],
      zoom: 1,
    });

    // Crear markers de todos los proyectos
    projects.forEach((p) => {
      const marker = new mapboxgl.Marker({ color: "blue" })
        .setLngLat([p.position.lng, p.position.lat])
        .setPopup(new mapboxgl.Popup().setText(p.title))
        .addTo(mapRef.current!);

      markersRef.current.push(marker);
    });

    if (showMap) {
      mapRef.current.resize();
    }
  }, [projects, showMap]);

  // Al seleccionar un proyecto, mover el mapa y resaltar el marker correspondiente (en teoria)
  useEffect(() => {
    if (selectedProject && mapRef.current) {
      const { lng, lat } = selectedProject.position;

      mapRef.current.flyTo({
        center: [lng, lat],
        zoom: 4,
      });

      // Resetear markers
      markersRef.current.forEach((m) => {
        m.getElement().style.backgroundColor = "blue";
        m.getElement().style.width = "12px";
        m.getElement().style.height = "12px";
      });

      // Buscar marker en esa coordenada y resaltarlo
      const marker = markersRef.current.find((m) => {
        const pos = m.getLngLat();
        return Math.abs(pos.lng - lng) < 1e-6 && Math.abs(pos.lat - lat) < 1e-6;
      });

      if (marker) {
        marker.togglePopup();
        marker.getElement().style.backgroundColor = "red";
        marker.getElement().style.width = "20px";
        marker.getElement().style.height = "20px";
      }
    }
  }, [selectedProject]);

  return <div ref={mapContainer} className={styles.map_container} />;
}