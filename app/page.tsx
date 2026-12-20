import NewPost from "@/components/NewPost";
import PostCard from "@/components/PostCard";
import EbookCard from "@/components/EbookCard";
import { EBOOKS, SITE_NAME } from "@/lib/ebooks";
import { createClient, supabaseConfigured } from "@/lib/supabase/server";
import type { Post } from "@/lib/types";

export const dynamic = "force-dynamic";

// Posts de boas-vindas exibidos antes de o banco ser conectado.
// São da equipe, não de usuários reais.
const BOAS_VINDAS: Post[] = [
  {
    id: "welcome-1",
    author_id: "equipe",
    content:
      "Bem-vindo(a) à nossa rede! 👋 Aqui a gente troca ideias práticas sobre finanças pessoais, renda extra, MEI e investimentos para iniciantes — sem promessa milagrosa. Crie sua conta e apresente-se: o que você faz e qual sua maior dúvida com dinheiro hoje?",
    created_at: new Date().toISOString(),
    profiles: {
      id: "equipe", username: "equipe", display_name: "Leandro (equipe)",
      bio: "", is_team: true, created_at: new Date().toISOString(),
    },
    likes_count: 0, comments_count: 0,
  },
  {
    id: "welcome-2",
    author_id: "equipe",
    content:
      "Na aba E-books você encontra nossos 6 guias práticos por R$ 19,90 cada — ou o combo com os 6 + 6 planilhas bônus por R$ 37,90 — com garantia de 7 dias. Na aba Afiliados, dá para ganhar 50% de comissão divulgando. Bora organizar o dinheiro juntos! 💰",
    created_at: new Date().toISOString(),
    profiles: {
      id: "equipe", username: "equipe", display_name: "Leandro (equipe)",
      bio: "", is_team: true, created_at: new Date().toISOString(),
    },
    likes_count: 0, comments_count: 0,
  },
];

async function carregarFeed(): Promise<{ posts: Post[]; meuId: string | null }> {
  if (!supabaseConfigured()) return { posts: BOAS_VINDAS, meuId: null };
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  const meuId = auth.user?.id ?? null;

  const { data } = await supabase
    .from("posts")
    .select("*, profiles!posts_author_id_fkey(*), likes(user_id), comments(id)")
    .order("created_at", { ascending: false })
    .limit(50);

  const posts: Post[] = (data ?? []).map((p: Record<string, unknown>) => {
    const likes = (p.likes as { user_id: string }[]) ?? [];
    const comments = (p.comments as { id: string }[]) ?? [];
    return {
      ...(p as unknown as Post),
      likes_count: likes.length,
      comments_count: comments.length,
      liked_by_me: meuId ? likes.some((l) => l.user_id === meuId) : false,
    };
  });
  return { posts: posts.length ? posts : BOAS_VINDAS, meuId };
}

export default async function Home() {
  const { posts, meuId } = await carregarFeed();
  return (
    <>
      <section className="hero">
        <h1>{SITE_NAME}: finanças práticas, em comunidade</h1>
        <p>
          Dicas, dúvidas e conquistas de quem está organizando o dinheiro,
          saindo das dívidas, vendendo pelo celular e começando a investir.
        </p>
      </section>
      <NewPost />
      {posts.map((post) => (
        <PostCard key={post.id} post={post} meuId={meuId} />
      ))}
      <h2 style={{ marginTop: 28 }}>📚 E-books em destaque</h2>
      <div className="ebook-grid">
        {EBOOKS.slice(0, 2).map((e) => (
          <EbookCard key={e.slug} ebook={e} />
        ))}
      </div>
    </>
  );
}
