"use client";

import Link from "next/link";
import Image from "next/image";
import { IoPlanetOutline } from "react-icons/io5";
import { GiCatch } from "react-icons/gi"; // 🔄 cambiado aquí

export default function Home() {
  return (
    <div
      className="relative min-h-screen flex items-center justify-center overflow-hidden text-white"
      style={{
        backgroundImage:
          "radial-gradient(circle at 20% 20%, #041c2c 0%, #000814 100%)",
      }}
    >
      {/* Fondos animados */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <div className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-green-500/30 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-yellow-400/20 blur-[100px] rounded-full animate-pulse"></div>
      </div>

      <main className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-16">
        {/* Logo central */}
        <div className="mb-10 flex flex-col items-center">
          <Image
            src="/next.svg"
            alt="Next.js"
            width={80}
            height={20}
            className="opacity-80"
          />
          <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold drop-shadow-[0_0_15px_#39ff14]">
            Portal Multiversal 🌌
          </h1>
          <p className="mt-3 text-gray-300 max-w-md">
            Explora dos universos únicos: el mundo de los Pokémon y el multiverso
            de Rick and Morty.  
            Elige tu destino y atraviesa el portal 🚪✨.
          </p>
        </div>

        {/* Tarjetas de elección */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {/* Pokémon */}
          <Link
            href="/pokemon"
            className="group bg-gradient-to-b from-yellow-400/20 to-yellow-600/10 border border-yellow-400/30 hover:border-yellow-300 rounded-2xl p-8 text-center shadow-lg hover:shadow-yellow-500/20 transition transform hover:scale-105"
          >
            <GiCatch
              size={70}
              className="mx-auto text-yellow-400 mb-4 group-hover:scale-110 transition-transform"
            />
            <h2 className="text-2xl font-bold text-yellow-300 group-hover:text-yellow-200">
              Mundo Pokémon
            </h2>
            <p className="mt-2 text-sm text-gray-300">
              Conoce a los 151 Pokémon originales y descubre sus habilidades.
            </p>
            <div className="mt-4 inline-block px-6 py-2 bg-yellow-400 text-black font-semibold rounded-full group-hover:bg-yellow-300 transition">
              Entrar
            </div>
          </Link>

          {/* Rick and Morty */}
          <Link
            href="/rickmorty"
            className="group bg-gradient-to-b from-green-400/20 to-cyan-500/10 border border-green-400/30 hover:border-green-300 rounded-2xl p-8 text-center shadow-lg hover:shadow-green-500/20 transition transform hover:scale-105"
          >
            <IoPlanetOutline
              size={70}
              className="mx-auto text-green-400 mb-4 animate-spin-slow group-hover:scale-110 transition-transform"
            />
            <h2 className="text-2xl font-bold text-green-300 group-hover:text-green-200">
              Multiverso Rick & Morty
            </h2>
            <p className="mt-2 text-sm text-gray-300">
              Explora personajes de todas las dimensiones del multiverso.
            </p>
            <div className="mt-4 inline-block px-6 py-2 bg-green-400 text-black font-semibold rounded-full group-hover:bg-green-300 transition">
              Entrar
            </div>
          </Link>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-sm text-gray-400">
          <p>Desarrollado con 💚 Next.js y APIs públicas</p>
          <p className="mt-1 opacity-70">© 2025 — Proyecto Multiverso</p>
        </footer>
      </main>
    </div>
  );
}
