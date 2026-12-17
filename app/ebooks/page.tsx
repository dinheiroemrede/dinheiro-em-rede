import EbookCard from "@/components/EbookCard";
import { EBOOKS } from "@/lib/ebooks";

export const metadata = { title: "E-books de finanças" };

export default function EbooksPage() {
  return (
    <>
      <h1 className="page">📚 Nossos e-books</h1>
      <p className="muted" style={{ marginBottom: 18 }}>
        Guias práticos em PDF, cada um com planilha bônus, por R$ 19,90 no
        lançamento (de R$ 47,00) e garantia de 7 dias. A compra é feita com
        segurança pela Hotmart.
      </p>
      <div className="ebook-grid">
        {EBOOKS.map((e) => (
          <div key={e.slug}>
            <EbookCard ebook={e} />
            <p className="muted" style={{ marginTop: -6 }}>{e.descricao}</p>
          </div>
        ))}
      </div>
    </>
  );
}
