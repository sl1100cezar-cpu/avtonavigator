import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "АвтоНавигатор — автомобили по всей России", description: "Находите и выбирайте автомобили по всей России." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ru"><body>{children}</body></html>; }
