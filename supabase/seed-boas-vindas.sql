-- Posts iniciais de boas-vindas da equipe.
-- Rode DEPOIS de criar sua conta no site (cadastro normal) e
-- trocar 'SEU_USERNAME' pelo seu nome de usuário.
-- Isso marca seu perfil como equipe e publica 3 posts de boas-vindas.

update public.profiles set is_team = true where username = 'SEU_USERNAME';

insert into public.posts (author_id, content)
select id, 'Bem-vindo(a) à nossa rede! 👋 Aqui a gente troca ideias práticas sobre finanças pessoais, renda extra, MEI e investimentos para iniciantes — sem promessa milagrosa. Apresente-se nos comentários: o que você faz e qual sua maior dúvida com dinheiro hoje?'
from public.profiles where username = 'SEU_USERNAME';

insert into public.posts (author_id, content)
select id, 'Regras rápidas da casa: respeito sempre, nada de spam nem link de aposta/pirâmide, e nenhum post aqui é recomendação de investimento. Conteúdo que quebrar as regras pode ser denunciado pelo botão no post. 📌'
from public.profiles where username = 'SEU_USERNAME';

insert into public.posts (author_id, content)
select id, 'Na aba E-books você encontra nossos 5 guias práticos (R$ 27,00 no lançamento, com planilha bônus e garantia de 7 dias). E na aba Afiliados dá para ganhar 50% de comissão divulgando. Bora organizar o dinheiro juntos! 💰'
from public.profiles where username = 'SEU_USERNAME';
