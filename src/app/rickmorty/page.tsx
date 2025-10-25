import Link from "next/link";
import Image from "next/image";
import { RickMortyListResponse, RickMortyListItem } from "@/types/rickmorty";
import { IoPlanet, IoPeople } from "react-icons/io5";
import ClientSearch from "./search/ClientSearch";

async function getCharacters(): Promise<RickMortyListItem[]> {
  const res = await fetch("https://rickandmortyapi.com/api/character", {
    cache: "force-cache", // SSG
  });

  if (!res.ok) {
    throw new Error("Error al obtener los personajes");
  }

  const data: RickMortyListResponse = await res.json();
  return data.results;
}

export default async function RickMortyList() {
  const characters = await getCharacters();

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#020617] via-[#051b26] to-[#0a0a0a] text-white">
      {/* ✨ Fondo con efecto de portal */}
      <div className="absolute inset-0 -z-10 opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-green-500 via-lime-300 to-transparent animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Título principal */}
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-5xl font-extrabold flex items-center gap-3 drop-shadow-[0_0_15px_rgba(0,255,150,0.5)]">
            <IoPlanet size={50} className="text-green-400 animate-spin-slow" />
            Rick & Morty Multiverse 🪐
          </h1>
          <Link
            href="/"
            className="text-sm px-4 py-2 border border-green-400 rounded-lg hover:bg-green-500 hover:text-black transition"
          >
            Volver al inicio
          </Link>
        </div>

        {/* Buscador (CSR) */}
        <div className="mb-10">
          <ClientSearch />
        </div>

        {/* Lista de personajes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {characters.map((char) => (
            <Link
              key={char.id}
              href={`/rickmorty/${char.id}`}
              className="group transform transition hover:scale-[1.04] hover:-rotate-1"
            >
              <div className="relative bg-gradient-to-br from-[#0f172a] to-[#0d2610] rounded-2xl shadow-[0_0_15px_rgba(34,197,94,0.3)] hover:shadow-[0_0_25px_rgba(34,197,94,0.7)] overflow-hidden">
                {/* Imagen del personaje */}
                <div className="relative w-full h-60 overflow-hidden">
                  <Image
                    src={char.image}
                    alt={char.name}
                    fill
                    style={{ objectFit: "cover" }}
                    loading="lazy"
                    className="transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Info */}
                <div className="p-5 text-center">
                  <h2 className="text-2xl font-bold text-lime-300 drop-shadow-[0_0_5px_#22c55e]">
                    {char.name}
                  </h2>

                  <p className="text-sm mt-2 text-gray-300">
                    {char.species} •{" "}
                    <span
                      className={`${
                        char.status === "Alive"
                          ? "text-green-400"
                          : char.status === "Dead"
                          ? "text-red-400"
                          : "text-yellow-400"
                      }`}
                    >
                      {char.status}
                    </span>
                  </p>

                  <div className="flex justify-center mt-3 text-xs gap-2 text-gray-400">
                    <IoPeople className="text-green-400" />
                    <span>ID: {char.id}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Créditos */}
        <p className="text-center text-gray-500 text-sm mt-16">
          Portal generado con Next.js + Tailwind CSS ⚡
        </p>
      </div>
    </div>
  );
}
