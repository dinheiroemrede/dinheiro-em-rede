import type { Ebook } from "@/lib/ebooks";

export default function EbookCard({ ebook }: { ebook: Ebook }) {
  return (
    <article className="card ebook">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={ebook.capa} alt={`Capa do e-book ${ebook.titulo}`} />
      <h3 style={{ marginTop: 12 }}>{ebook.titulo}</h3>
      <p className="muted">{ebook.subtitulo}</p>
      <p className="price" style={{ margin: "10px 0" }}>
        <s>{ebook.precoAntigo}</s>
        {ebook.preco}
      </p>
      <p className="muted" style={{ marginBottom: 12 }}>
        Planilha bônus incluída · Garantia de 7 dias
      </p>
      <a className="btn" href={ebook.link} target="_blank" rel="noopener noreferrer">
        Quero este e-book
      </a>
    </article>
  );
}
