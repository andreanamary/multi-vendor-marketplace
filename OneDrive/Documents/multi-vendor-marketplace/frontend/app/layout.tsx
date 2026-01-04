import "./globals.css";

export const metadata = {
  title: "Multi Vendor Marketplace",
  description: "Marketplace app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
