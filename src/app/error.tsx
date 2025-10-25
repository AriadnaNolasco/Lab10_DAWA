'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';

interface ErrorProps {
    error: Error;
    reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorProps) {
    useEffect(() => {
        console.error('Captured error in error.tsx:', error);
    }, [error]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white px-4">
            <div className="max-w-xl bg-white/5 p-8 rounded-2xl shadow-lg backdrop-blur-sm text-center">
                <h1 className="text-3xl font-bold mb-2">¡Ups! Algo salió mal</h1>
                <p className="mb-4 text-gray-300">
                    Se produjo un error inesperado en esta parte de la aplicación.
                </p>

                <details className="mb-4 text-sm text-gray-400 bg-white/10 p-3 rounded">
                    <summary className="cursor-pointer">Ver detalles del error</summary>
                    <pre className="whitespace-pre-wrap mt-2 text-xs">{error?.message}</pre>
                </details>

                <div className="flex flex-wrap justify-center gap-3">
                    <button
                        onClick={() => reset()}
                        className="px-4 py-2 bg-indigo-600 rounded hover:bg-indigo-700 transition"
                    >
                        Reintentar
                    </button>

                    <Link
                        href="/"
                        className="px-4 py-2 border border-white/20 rounded hover:bg-white/10 transition"
                    >
                        Volver al inicio
                    </Link>
                </div>
            </div>
        </div>
    );
}
