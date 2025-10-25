'use client';

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { RickMortyListItem } from "@/types/rickmorty";

export default function ClientSearch() {
    const [query, setQuery] = useState("");
    const [status, setStatus] = useState("");
    const [type, setType] = useState("");
    const [gender, setGender] = useState("");
    const [results, setResults] = useState<RickMortyListItem[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // No buscar si todos los filtros están vacíos
        if (!query && !status && !type && !gender) {
            setResults([]);
            return;
        }

        const delay = setTimeout(() => {
            setLoading(true);

            const searchParams = new URLSearchParams();
            if (query) searchParams.set("name", query);
            if (status) searchParams.set("status", status);
            if (type) searchParams.set("type", type);
            if (gender) searchParams.set("gender", gender);

            fetch(`https://rickandmortyapi.com/api/character/?${searchParams.toString()}`)
                .then((res) => res.json())
                .then((data) => setResults(data.results || []))
                .catch(() => setResults([]))
                .finally(() => setLoading(false));
        }, 400); // debounce 400ms

        return () => clearTimeout(delay);
    }, [query, status, type, gender]);

    return (
        <div className="bg-white/5 p-5 rounded-xl shadow mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-white">Buscar Personajes</h2>

            {/* Campos de búsqueda */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
                <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Buscar por nombre..."
                    className="p-2 rounded bg-white/10 text-white placeholder-gray-400 focus:outline-none"
                />

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="p-2 rounded bg-white/10 text-white focus:outline-none"
                >
                    <option value="">Estado</option>
                    <option value="alive">Alive</option>
                    <option value="dead">Dead</option>
                    <option value="unknown">Unknown</option>
                </select>

                <input
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    placeholder="Tipo (opcional)"
                    className="p-2 rounded bg-white/10 text-white placeholder-gray-400 focus:outline-none"
                />

                <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="p-2 rounded bg-white/10 text-white focus:outline-none"
                >
                    <option value="">Género</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="genderless">Genderless</option>
                    <option value="unknown">Unknown</option>
                </select>
            </div>

            {/* Estado de carga */}
            {loading && <p className="text-gray-300 text-sm">Buscando personajes...</p>}

            {/* Resultados */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
                {results.map((char) => (
                    <Link
                        key={char.id}
                        href={`/rickmorty/${char.id}`}
                        className="bg-white/10 hover:bg-white/20 p-3 rounded-lg shadow transition transform hover:scale-105"
                    >
                        <div className="relative w-full h-40">
                            <Image
                                src={char.image}
                                alt={char.name}
                                fill
                                style={{ objectFit: "cover" }}
                                loading="lazy"
                                className="rounded-lg"
                            />
                        </div>
                        <p className="text-sm text-center mt-2 font-medium">{char.name}</p>
                        <p className="text-xs text-center text-gray-400">
                            {char.species} • {char.status}
                        </p>
                    </Link>
                ))}

                {!loading && results.length === 0 && (query || status || type || gender) && (
                    <p className="col-span-full text-center text-gray-400">
                        No se encontraron resultados.
                    </p>
                )}
            </div>
        </div>
    );
}
