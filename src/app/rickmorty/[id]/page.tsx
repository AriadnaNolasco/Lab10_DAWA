import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RickMortyCharacter, RickMortyListResponse } from "@/types/rickmorty";
import { IoPlanetOutline } from "react-icons/io5";

// Revalidar datos cada 24 horas (86,400 segundos)
export const revalidate = 86400;

// Obtiene el detalle de un personaje por ID
async function getCharacter(id: string): Promise<RickMortyCharacter> {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`, {
    next: { revalidate: 86400 }, // ISR: revalida cada 24 h
  });

  if (!res.ok) {
    notFound(); // muestra página personalizada si no existe
  }

  return res.json();
}

// Genera rutas estáticas por ID
export async function generateStaticParams() {
  const res = await fetch("https://rickandmortyapi.com/api/character", {
    cache: "force-cache",
  });

  if (!res.ok) {
    throw new Error("Error al generar rutas estáticas");
  }

  const data: RickMortyListResponse = await res.json();

  return data.results.map((char) => ({
    id: char.id.toString(),
  }));
}

export default async function CharacterPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const character = await getCharacter(id);

  return (
    <div
      className="relative min-h-screen text-white overflow-hidden"
      style={{
        backgroundImage:
          "radial-gradient(circle at 20% 20%, #041c2c 0%, #000814 100%)",
      }}
    >
      {/* Fondos de portales */}
      <div className="absolute inset-0 opacity-40 overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-green-500/20 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-400/20 blur-[100px] rounded-full animate-pulse"></div>
      </div>

      <div className="relative max-w-5xl mx-auto p-8 z-10">
        {/* Enlace de retorno */}
        <Link
          href="/rickmorty"
          className="inline-block text-sm text-green-300 hover:text-green-400 mb-8 transition"
        >
          ← Volver al multiverso
        </Link>

        {/* Contenedor del personaje */}
        <div className="bg-gray-900/60 rounded-2xl shadow-lg border border-green-500/30 p-8 backdrop-blur-md relative">
          {/* Glow detrás del card */}
          <div className="absolute inset-0 bg-green-500/10 rounded-2xl blur-3xl opacity-0 hover:opacity-20 transition-all"></div>

          <div className="flex flex-col md:flex-row gap-8 items-center">
            {/* Imagen con efecto portal */}
            <div className="relative w-64 h-64 flex-shrink-0 rounded-full overflow-hidden shadow-lg border-4 border-green-400/50 hover:border-green-300 transition">
              <Image
                src={character.image}
                alt={character.name}
                fill
                style={{ objectFit: "cover" }}
                className="rounded-full group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
            </div>

            {/* Datos del personaje */}
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl font-extrabold text-green-300 drop-shadow-[0_0_10px_#39ff14]">
                {character.name}
              </h1>
              <p className="text-gray-300 mt-2 text-lg">
                {character.species} •{" "}
                <span
                  className={
                    character.status === "Alive"
                      ? "text-green-400"
                      : character.status === "Dead"
                      ? "text-red-400"
                      : "text-yellow-400"
                  }
                >
                  {character.status}
                </span>{" "}
                • {character.gender}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <h3 className="text-green-400 uppercase text-xs mb-1 tracking-wider">
                    Origen
                  </h3>
                  <p>{character.origin?.name}</p>
                </div>
                <div>
                  <h3 className="text-green-400 uppercase text-xs mb-1 tracking-wider">
                    Ubicación actual
                  </h3>
                  <p>{character.location?.name}</p>
                </div>
                <div>
                  <h3 className="text-green-400 uppercase text-xs mb-1 tracking-wider">
                    Tipo
                  </h3>
                  <p>{character.type || "—"}</p>
                </div>
                <div>
                  <h3 className="text-green-400 uppercase text-xs mb-1 tracking-wider">
                    Creado
                  </h3>
                  <p>{new Date(character.created).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sección de episodios */}
          <div className="mt-10">
            <h2 className="text-2xl font-semibold text-green-300 mb-3">
              Apariciones en episodios
            </h2>
            <div className="max-h-48 overflow-auto bg-white/5 rounded-lg p-4 border border-green-500/20">
              <ul className="grid grid-cols-2 md:grid-cols-3 gap-2 text-gray-300 text-sm">
                {character.episode.map((ep) => {
                  const epId = ep.split("/").pop();
                  return (
                    <li
                      key={epId}
                      className="hover:text-green-400 transition-colors"
                    >
                      🌀 Episodio {epId}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Enlace a la API */}
          <div className="mt-8 text-center">
            <a
              href={character.url}
              target="_blank"
              rel="noreferrer"
              className="text-green-400 hover:text-green-300 underline text-sm"
            >
              Ver personaje en la API oficial
            </a>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-400 text-sm">
          <IoPlanetOutline
            size={32}
            className="mx-auto mb-2 text-green-400 animate-spin-slow"
          />
          <p>Explorador interdimensional</p>
        </footer>
      </div>
    </div>
  );
}
