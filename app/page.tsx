"use client";
import Image from "next/image";
import Nav from "@/components/Nav/Nav";
import ProjectMap from "@/components/ProjectMap/ProjectMap";
import { useEffect } from "react";
import { useProjectStore } from "@/store/projects";
import Principal from "@/components/Principal/Principal";


export default function Home() {
  const { setProjects } = useProjectStore();

  useEffect(() => {
    const loadData = async () => {
      const res = await fetch("/api/projects");
      const data = await res.json();
      setProjects(data);
      console.log(data);
    };
    loadData();
  }, [setProjects]);

  return (
    <>
      <Nav/>
      <Principal />
    </>
  );
}
