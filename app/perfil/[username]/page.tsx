import PostCard from "@/components/PostCard";
import { createClient, supabaseConfigured } from "@/lib/supabase/server";
import type { Post, Profile } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function PerfilPublicoPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  if (!supabaseConfigured())
    return <div className="card">Perfis disponíveis após conectar o banco de dados.</div>;

  const supabase = await createClient();
  const { data: perfil } = await supabase
    .from("profiles").select("*").eq("username", username).single();
  if (!perfil) return <div className="card">Usuário @{username} não encontrado.</div>;

  const { data: auth } = await supabase.auth.getUser();
  const { data } = await supabase
    .from("posts")
    .select("*, profiles!posts_author_id_fkey(*), likes(user_id), comments(id)")
    .eq("author_id", (perfil as Profile).id)
    .order("created_at", { ascending: false })
    .limit(50);

  const posts: Post[] = (data ?? []).map((p: Record<string, unknown>) => ({
    ...(p as unknown as Post),
    likes_count: ((p.likes as unknown[]) ?? []).length,
    comments_count: ((p.comments as unknown[]) ?? []).length,
  }));

  const p = perfil as Profile;
  return (
    <>
      <div className="card">
        <div className="post-head">
          <div className="avatar">{(p.display_name || p.username)[0]?.toUpperCase()}</div>
          <div>
            <strong style={{ fontSize: "1.2rem" }}>{p.display_name || p.username}</strong>{" "}
            {p.is_team && <span className="badge">EQUIPE</span>}
            <div className="muted">
              @{p.username} · membro desde {new Date(p.created_at).toLocaleDateString("pt-BR")}
            </div>
          </div>
        </div>
        {p.bio && <p>{p.bio}</p>}
      </div>
      <h2>Posts de @{p.username}</h2>
      {posts.length === 0 && <p className="muted">Nenhum post ainda.</p>}
      {posts.map((post) => (
        <PostCard key={post.id} post={post} meuId={auth.user?.id ?? null} />
      ))}
    </>
  );
}
