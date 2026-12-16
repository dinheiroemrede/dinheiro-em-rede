# Dinheiro em Rede — rede social de e-books de finanças

MVP de uma rede social pública focada em finanças pessoais, renda extra,
autônomos/MEIs e investimentos para iniciantes, com vitrine dos 5 e-books
do Leandro (Hotmart) e página de afiliados (50% de comissão).

**Stack:** Next.js (App Router) + Supabase (Auth + Postgres com RLS).
Deploy gratuito: **Vercel** (site) + **Supabase** (banco/login).

## O que já funciona no MVP

- Cadastro e login de usuários (e-mail + senha, via Supabase Auth)
- Perfil público (`/perfil/usuario`) e edição do próprio perfil (nome e bio)
- Feed de posts, criar post, curtir, comentar
- Denunciar post (moderação básica; denúncias aparecem no painel do Supabase)
- Vitrine dos 5 e-books com capa, preço e link Hotmart (`/ebooks`)
- Página de afiliados explicando os 50% (`/afiliados`)
- Busca de posts e pessoas (`/busca`) e regras da comunidade (`/regras`)
- Sem banco conectado, o site abre em modo vitrine com posts de boas-vindas
  da equipe (nenhum usuário falso).

## Passo a passo para colocar no ar (grátis)

### 1. Criar o banco no Supabase (~5 min)
1. Crie conta em https://supabase.com e clique em **New project**
   (nome livre, ex.: `dinheiro-em-rede`; guarde a senha do banco).
2. No projeto, abra **SQL Editor**, cole todo o conteúdo de
   [`supabase/schema.sql`](supabase/schema.sql) e clique em **Run**.
   Isso cria as tabelas (perfis, posts, curtidas, comentários, denúncias)
   com segurança por linha (RLS).
3. Em **Project Settings > API**, copie a **Project URL** e a chave
   **anon public** — você vai usá-las no passo 3.
4. (Opcional) Em **Authentication > Providers > Email**, você pode desligar
   "Confirm email" para o cadastro entrar direto, sem confirmar e-mail.

### 2. Subir o código no GitHub
1. Crie conta em https://github.com e um repositório novo (ex.: `dinheiro-em-rede`).
2. Envie esta pasta para o repositório (pelo site do GitHub: **Add file >
   Upload files**, ou via git: `git init && git add . && git commit -m "MVP"
   && git remote add origin <url-do-repo> && git push -u origin main`).

### 3. Publicar na Vercel (~5 min)
1. Crie conta em https://vercel.com (pode entrar com o GitHub).
2. **Add New > Project**, importe o repositório `dinheiro-em-rede`.
3. Em **Environment Variables**, adicione:
   - `NEXT_PUBLIC_SUPABASE_URL` = Project URL do Supabase
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = chave anon public
   - (opcional) `NEXT_PUBLIC_SITE_NAME` = nome da rede
4. Clique em **Deploy**. Em ~1 minuto o site ganha um endereço público
   tipo `dinheiro-em-rede.vercel.app`.

### 4. Primeiros passos depois do deploy
1. Acesse o site, **crie sua conta** (Leandro) com seu nome de usuário.
2. No Supabase (**SQL Editor**), rode
   [`supabase/seed-boas-vindas.sql`](supabase/seed-boas-vindas.sql) trocando
   `SEU_USERNAME` pelo seu usuário: isso marca seu perfil como **EQUIPE** e
   publica os 3 posts de boas-vindas.
3. Divulgue o link nos grupos/WhatsApp. Quem entrar já pode se cadastrar,
   postar e comprar/divulgar os e-books.

### 5. Domínio próprio (opcional, ~R$ 40/ano)
Na Vercel: **Project > Settings > Domains**, adicione seu domínio
(ex.: `dinheiroemrede.com.br`, comprado no Registro.br) e siga as
instruções de DNS que a Vercel mostra.

## Rodar localmente (desenvolvimento)

```bash
npm install
cp .env.example .env.local   # preencha com URL/chave do Supabase
npm run dev                  # http://localhost:3000
npm run build                # teste de produção
```

## Moderação

- Denúncias ficam na tabela `reports` (Supabase > Table Editor).
- Para ocultar um post: na tabela `posts`, marque `is_hidden = true`.
- Para banir um usuário: Supabase > Authentication > Users > Delete
  (posts e comentários dele somem junto).

## Custos

- Supabase e Vercel: planos gratuitos suficientes para começar
  (limites generosos; só paga se a rede crescer muito).
- Domínio próprio: opcional.

## Próximas evoluções sugeridas

Foto de perfil (Supabase Storage), seguir usuários, notificações,
posts com imagem, área de membros com conteúdo dos e-books, app/PWA.
