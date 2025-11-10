import "./globals.css";

export const metadata = {
  title: "MedVista | Healthcare Product Stories",
  description: "Instagram-inspired feed highlighting innovative healthcare business products."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
