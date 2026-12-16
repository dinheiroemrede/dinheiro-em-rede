export const metadata = { title: "Regras da comunidade" };

export default function RegrasPage() {
  return (
    <>
      <h1 className="page">📌 Regras da comunidade</h1>
      <p className="muted" style={{ marginBottom: 14 }}>
        Para a rede continuar útil e segura para todo mundo:
      </p>
      <ul className="rules">
        <li><strong>Respeito sempre.</strong> Nada de ofensas, assédio ou discriminação.</li>
        <li><strong>Sem spam.</strong> Divulgação repetida, link em massa e propaganda fora de contexto serão removidos.</li>
        <li><strong>Proibido:</strong> apostas, pirâmides, “dinheiro fácil”, venda de dados, golpes e conteúdo ilegal.</li>
        <li><strong>Não é recomendação de investimento.</strong> Posts são opiniões e experiências pessoais; decida por sua conta e risco.</li>
        <li><strong>Afiliados:</strong> pode divulgar nossos e-books com seu link, com honestidade e sem promessa de ganho garantido — de preferência em posts com conteúdo útil, não só o link.</li>
        <li><strong>Privacidade:</strong> não poste CPF, senhas, dados bancários ou de terceiros.</li>
        <li><strong>Denúncia:</strong> viu algo fora das regras? Use o botão “Denunciar” no post. A equipe analisa e pode ocultar o conteúdo e banir contas reincidentes.</li>
      </ul>
    </>
  );
}
