import Link from "next/link";
import { IoPlanetOutline } from "react-icons/io5";

export default function NotFoundRickMorty() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 to-gray-800 text-white px-4">
            <div className="max-w-lg text-center bg-white/5 p-8 rounded-2xl shadow-lg backdrop-blur-sm">
                <IoPlanetOutline size={60} className="mx-auto mb-4 text-green-400" />
                <h1 className="text-3xl font-bold mb-2">Personaje no encontrado</h1>
                <p className="text-gray-300 mb-6">
                    Parece que este personaje no existe en el universo de Rick and Morty
                    o fue borrado por un portal interdimensional 🌀.
                </p>

                <Link
                    href="/rickmorty"
                    className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded transition"
                >
                    Volver a la lista
                </Link>
            </div>
        </div>
    );
}
