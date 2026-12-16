import { EBOOKS } from "@/lib/ebooks";

export const metadata = { title: "Programa de afiliados — 50% de comissão" };

export default function AfiliadosPage() {
  return (
    <>
      <h1 className="page">🤝 Ganhe divulgando: 50% de comissão</h1>
      <p className="muted">
        Todos os nossos e-books têm programa de afiliados ativo na Hotmart com{" "}
        <strong>50% de comissão</strong> por venda e afiliação em 1 clique.
        Você divulga com seu link, a Hotmart cuida do pagamento e da entrega,
        e a comissão cai na sua conta Hotmart.
      </p>
      <h2>Como funciona</h2>
      <ul className="rules">
        <li>Crie uma conta gratuita de afiliado na Hotmart (hotmart.com).</li>
        <li>Abra a página do e-book que quer divulgar e clique em “Afiliar-se”.</li>
        <li>Compartilhe seu link de afiliado no WhatsApp, Instagram, grupos e aqui na comunidade (sem spam, conforme as regras).</li>
        <li>A cada venda aprovada, 50% do valor é seu, seguindo as regras de saque da Hotmart.</li>
      </ul>
      <h2>E-books para divulgar</h2>
      {EBOOKS.map((e) => (
        <div className="card" key={e.slug} style={{ display: "flex", gap: 14, alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={e.capa} alt="" width={64} height={64} style={{ borderRadius: 8 }} />
          <div style={{ flex: 1 }}>
            <strong>{e.titulo}</strong>
            <div className="muted">{e.preco} · comissão de 50%</div>
          </div>
          <a className="btn small" href={e.link} target="_blank" rel="noopener noreferrer">
            Ver na Hotmart
          </a>
        </div>
      ))}
      <p className="muted">
        Divulgue com honestidade: nada de promessa de ganho garantido. Quem
        compra tem 7 dias de garantia, e comissões de vendas reembolsadas são
        estornadas pela Hotmart.
      </p>
    </>
  );
}
