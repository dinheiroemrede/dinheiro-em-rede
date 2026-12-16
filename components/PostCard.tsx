"use client";
import { useState } from "react";
import Link from "next/link";
import { createClient, supabaseConfigured } from "@/lib/supabase/client";
import type { Comment, Post } from "@/lib/types";

function quando(iso: string) {
  return new Date(iso).toLocaleString("pt-BR", {
    day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit",
  });
}

export default function PostCard({ post, meuId }: { post: Post; meuId: string | null }) {
  const [likes, setLikes] = useState(post.likes_count ?? 0);
  const [liked, setLiked] = useState(Boolean(post.liked_by_me));
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [novoComentario, setNovoComentario] = useState("");
  const [msg, setMsg] = useState("");
  const autor = post.profiles;

  function exigirLogin() {
    if (!supabaseConfigured() || !meuId) {
      window.location.href = "/login";
      return true;
    }
    return false;
  }

  async function curtir() {
    if (exigirLogin()) return;
    const supabase = createClient();
    if (liked) {
      await supabase.from("likes").delete().eq("post_id", post.id).eq("user_id", meuId);
      setLikes(likes - 1); setLiked(false);
    } else {
      await supabase.from("likes").insert({ post_id: post.id, user_id: meuId });
      setLikes(likes + 1); setLiked(true);
    }
  }

  async function abrirComentarios() {
    setShowComments(!showComments);
    if (!showComments && supabaseConfigured()) {
      const { data } = await createClient()
        .from("comments")
        .select("*, profiles(*)")
        .eq("post_id", post.id)
        .order("created_at", { ascending: true });
      setComments((data as Comment[]) ?? []);
    }
  }

  async function comentar(e: React.FormEvent) {
    e.preventDefault();
    if (exigirLogin() || !novoComentario.trim()) return;
    const { data, error } = await createClient()
      .from("comments")
      .insert({ post_id: post.id, author_id: meuId, content: novoComentario.trim() })
      .select("*, profiles(*)")
      .single();
    if (!error && data) {
      setComments([...comments, data as Comment]);
      setNovoComentario("");
    }
  }

  async function denunciar() {
    if (exigirLogin()) return;
    const motivo = window.prompt("Por que você está denunciando este post?");
    if (motivo === null) return;
    const { error } = await createClient()
      .from("reports")
      .insert({ post_id: post.id, reporter_id: meuId, reason: motivo });
    setMsg(error ? "Você já denunciou este post." : "Denúncia enviada. Obrigado!");
  }

  return (
    <article className="card">
      <div className="post-head">
        <div className="avatar">{(autor?.display_name || autor?.username || "?")[0]?.toUpperCase()}</div>
        <div>
          <strong>
            {autor ? (
              <Link href={`/perfil/${autor.username}`}>{autor.display_name || autor.username}</Link>
            ) : "Membro"}
          </strong>{" "}
          {autor?.is_team && <span className="badge">EQUIPE</span>}
          <div className="muted">@{autor?.username} · {quando(post.created_at)}</div>
        </div>
      </div>
      <p style={{ whiteSpace: "pre-wrap" }}>{post.content}</p>
      <div className="post-actions">
        <button className={liked ? "liked" : ""} onClick={curtir}>
          {liked ? "❤️" : "🤍"} {likes}
        </button>
        <button onClick={abrirComentarios}>💬 {post.comments_count ?? comments.length}</button>
        <button onClick={denunciar}>🚩 Denunciar</button>
      </div>
      {msg && <p className="muted" style={{ marginTop: 8 }}>{msg}</p>}
      {showComments && (
        <div>
          {comments.map((c) => (
            <div className="comment" key={c.id}>
              <strong>{c.profiles?.display_name || c.profiles?.username}</strong>{" "}
              <span className="muted">@{c.profiles?.username} · {quando(c.created_at)}</span>
              <p>{c.content}</p>
            </div>
          ))}
          {comments.length === 0 && <p className="comment muted">Nenhum comentário ainda. Seja o primeiro!</p>}
          <form onSubmit={comentar} style={{ marginTop: 12 }}>
            <input
              value={novoComentario}
              onChange={(e) => setNovoComentario(e.target.value)}
              placeholder="Escreva um comentário..."
              maxLength={500}
            />
            <button className="btn small" type="submit">Comentar</button>
          </form>
        </div>
      )}
    </article>
  );
}
