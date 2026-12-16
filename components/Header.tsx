"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient, supabaseConfigured } from "@/lib/supabase/client";
import { SITE_NAME } from "@/lib/ebooks";

export default function Header() {
  const [user, setUser] = useState<string | null>(null);
  useEffect(() => {
    if (!supabaseConfigured()) return;
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => setUser(data.user?.email ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) =>
      setUser(session?.user?.email ?? null)
    );
    return () => sub.subscription.unsubscribe();
  }, []);

  async function sair() {
    await createClient().auth.signOut();
    window.location.href = "/";
  }

  return (
    <header className="top">
      <div className="inner">
        <Link href="/" className="logo">💰 {SITE_NAME.split(" ")[0]} <span>{SITE_NAME.split(" ").slice(1).join(" ")}</span></Link>
        <nav className="main">
          <Link href="/">Feed</Link>
          <Link href="/ebooks">E-books</Link>
          <Link href="/afiliados">Afiliados</Link>
          <Link href="/busca">Buscar</Link>
          <Link href="/regras">Regras</Link>
          {user ? (
            <>
              <Link href="/perfil">Meu perfil</Link>
              <a href="#" onClick={(e) => { e.preventDefault(); sair(); }}>Sair</a>
            </>
          ) : (
            <>
              <Link href="/login">Entrar</Link>
              <Link href="/cadastro">Criar conta</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
