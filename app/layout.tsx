import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "АвтоНавигатор — объявления по всей России",
  description: "Покупайте, продавайте и находите услуги по всей России."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}