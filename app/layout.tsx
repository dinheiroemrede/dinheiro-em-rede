import "./globals.css";
import Header from "@/components/Header";
import { SITE_NAME } from "@/lib/ebooks";

export const metadata = {
  title: `${SITE_NAME} — comunidade de finanças e e-books`,
  description:
    "Rede social de finanças pessoais, renda extra, MEI e investimentos para iniciantes. Dicas práticas, e-books e programa de afiliados.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />
        <main className="container">{children}</main>
        <footer>
          {SITE_NAME} — conteúdo educacional, sem promessa de ganho e sem
          recomendação de investimento. E-books vendidos via Hotmart com
          garantia de 7 dias.
        </footer>
      </body>
    </html>
  );
}
