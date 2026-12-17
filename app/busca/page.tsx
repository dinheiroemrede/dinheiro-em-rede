"use client";
import { useState } from "react";
import Link from "next/link";
import { createClient, supabaseConfigured } from "@/lib/supabase/client";
import PostCard from "@/components/PostCard";
import type { Post, Profile } from "@/lib/types";

export default function BuscaPage() {
  const [termo, setTermo] = useState("");
  const [posts, setPosts] = useState<Post[]>([]);
  const [perfis, setPerfis] = useState<Profile[]>([]);
  const [buscou, setBuscou] = useState(false);

  async function buscar(e: React.FormEvent) {
    e.preventDefault();
    if (!supabaseConfigured() || !termo.trim()) return;
    const supabase = createClient();
    const q = `%${termo.trim()}%`;
    const [{ data: p }, { data: u }] = await Promise.all([
      supabase.from("posts").select("*, profiles!posts_author_id_fkey(*), likes(user_id), comments(id)")
        .ilike("content", q).order("created_at", { ascending: false }).limit(30),
      supabase.from("profiles").select("*")
        .or(`username.ilike.${q},display_name.ilike.${q}`).limit(20),
    ]);
    setPosts(((p ?? []) as Record<string, unknown>[]).map((x) => ({
      ...(x as unknown as Post),
      likes_count: ((x.likes as unknown[]) ?? []).length,
      comments_count: ((x.comments as unknown[]) ?? []).length,
    })));
    setPerfis((u as Profile[]) ?? []);
    setBuscou(true);
  }

  return (
    <>
      <h1 className="page">🔎 Buscar</h1>
      <form onSubmit={buscar} style={{ display: "flex", gap: 10 }}>
        <input value={termo} onChange={(e) => setTermo(e.target.value)}
          placeholder="Busque por palavra, tema ou pessoa..." style={{ flex: 1 }} />
        <button className="btn" type="submit" style={{ height: "fit-content" }}>Buscar</button>
      </form>
      {!supabaseConfigured() && (
        <p className="muted">A busca funciona após conectar o banco de dados (veja o README).</p>
      )}
      {buscou && perfis.length > 0 && (
        <>
          <h2>Pessoas</h2>
          {perfis.map((u) => (
            <div className="card" key={u.id}>
              <Link href={`/perfil/${u.username}`}>
                <strong>{u.display_name || u.username}</strong>{" "}
                <span className="muted">@{u.username}</span>
              </Link>
              {u.bio && <p className="muted">{u.bio}</p>}
            </div>
          ))}
        </>
      )}
      {buscou && (
        <>
          <h2>Posts</h2>
          {posts.length === 0 && <p className="muted">Nenhum post encontrado.</p>}
          {posts.map((post) => (
            <PostCard key={post.id} post={post} meuId={null} />
          ))}
        </>
      )}
    </>
  );
}
