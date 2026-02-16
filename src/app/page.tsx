"use client";

import { useState } from "react";
import { login } from "./actions";
import GlowCard from "@/components/GlowCard";
import NeonButton from "@/components/NeonButton";

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setError(null);
    setLoading(true);

    const result = await login(formData);

    // Si llegamos aquí, es que hubo error (si no, redirect lo maneja)
    if (result?.error) {
      setError(result.error);
    }
    setLoading(false);
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-dark-bg relative overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-neon-pink/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-neon-cyan/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-green/5 rounded-full blur-3xl" />

      {/* Scanlines overlay */}
      <div className="scanlines" />

      <GlowCard color="pink" className="w-full max-w-md mx-4 z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-wider mb-2">
            <span className="text-neon-pink">NEON</span>{" "}
            <span className="text-neon-cyan">PARTY</span>
          </h1>
          <p className="text-sm text-gray-400 tracking-widest uppercase">
            🎂 Estás invitado/a 🎂
          </p>
        </div>

        {/* Login Form */}
        <form action={handleSubmit} className="space-y-6">
          {/* Username */}
          <div className="space-y-2">
            <label
              htmlFor="username"
              className="block text-xs uppercase tracking-widest text-neon-cyan"
            >
              Usuario
            </label>
            <input
              id="username"
              name="username"
              type="text"
              required
              autoComplete="username"
              placeholder="Tu nombre de usuario"
              className="
                w-full px-4 py-3 rounded-lg
                bg-dark-bg/60 border border-neon-cyan/30
                text-white placeholder-gray-500
                focus:outline-none focus:border-neon-cyan focus:shadow-glow-cyan
                transition-all duration-300
              "
            />
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label
              htmlFor="password"
              className="block text-xs uppercase tracking-widest text-neon-cyan"
            >
              Contraseña
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              placeholder="Tu contraseña"
              className="
                w-full px-4 py-3 rounded-lg
                bg-dark-bg/60 border border-neon-cyan/30
                text-white placeholder-gray-500
                focus:outline-none focus:border-neon-cyan focus:shadow-glow-cyan
                transition-all duration-300
              "
            />
          </div>

          {/* Error message */}
          {error && (
            <div className="text-neon-pink text-sm text-center bg-neon-pink/10 border border-neon-pink/30 rounded-lg p-3 animate-pulse-glow">
              ⚠️ {error}
            </div>
          )}

          {/* Submit button */}
          <NeonButton
            type="submit"
            color="cyan"
            fullWidth
            disabled={loading}
          >
            {loading ? "Entrando..." : "🚀 Entrar a la Fiesta"}
          </NeonButton>
        </form>

        {/* Footer hint */}
        <p className="text-center text-gray-600 text-xs mt-6 tracking-wide">
          Usa las credenciales de tu invitación
        </p>
      </GlowCard>
    </main>
  );
}
