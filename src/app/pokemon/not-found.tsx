import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 text-gray-800 p-6">
            <div className="max-w-lg text-center bg-white p-8 rounded-xl shadow">
                <h1 className="text-4xl font-bold mb-2">404 — Página no encontrada</h1>
                <p className="mb-4">No encontramos la página que buscabas. Puede estar mal la URL o el recurso ya no existe.</p>

                <div className="flex justify-center gap-4">
                    <Link href="/pokemon" className="px-4 py-2 bg-indigo-600 text-white rounded">
                        Volver al Pokédex
                    </Link>

                    <Link href="/" className="px-4 py-2 border rounded">
                        Ir al inicio
                    </Link>
                </div>
            </div>
        </div>
    );
}
