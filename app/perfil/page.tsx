"use client";
import { useEffect, useState } from "react";
import { createClient, supabaseConfigured } from "@/lib/supabase/client";
import type { Profile } from "@/lib/types";

export default function MeuPerfilPage() {
  const [perfil, setPerfil] = useState<Profile | null>(null);
  const [nome, setNome] = useState("");
  const [bio, setBio] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (!supabaseConfigured()) return;
    (async () => {
      const supabase = createClient();
      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) { window.location.href = "/login"; return; }
      const { data } = await supabase
        .from("profiles").select("*").eq("id", auth.user.id).single();
      if (data) {
        setPerfil(data as Profile);
        setNome(data.display_name ?? "");
        setBio(data.bio ?? "");
      }
    })();
  }, []);

  async function salvar(e: React.FormEvent) {
    e.preventDefault();
    if (!perfil) return;
    const { error } = await createClient()
      .from("profiles")
      .update({ display_name: nome.trim(), bio: bio.trim() })
      .eq("id", perfil.id);
    setMsg(error ? "Não foi possível salvar." : "Perfil atualizado! ✅");
  }

  if (!supabaseConfigured())
    return <div className="card">Perfil disponível após conectar o banco de dados (veja o README).</div>;
  if (!perfil) return <div className="card">Carregando seu perfil...</div>;

  return (
    <>
      <h1 className="page">Meu perfil</h1>
      <p className="muted" style={{ marginBottom: 14 }}>
        @{perfil.username} {perfil.is_team && <span className="badge">EQUIPE</span>} ·
        membro desde {new Date(perfil.created_at).toLocaleDateString("pt-BR")}
      </p>
      <form className="card" onSubmit={salvar}>
        <label>Nome de exibição</label>
        <input value={nome} onChange={(e) => setNome(e.target.value)} maxLength={60} />
        <label>Bio (conte o que você faz)</label>
        <textarea rows={3} value={bio} onChange={(e) => setBio(e.target.value)} maxLength={280}
          placeholder="Ex.: MEI, vendo marmitas pelo WhatsApp e organizando as finanças." />
        {msg && <div className="ok">{msg}</div>}
        <button className="btn" type="submit">Salvar</button>
      </form>
    </>
  );
}
