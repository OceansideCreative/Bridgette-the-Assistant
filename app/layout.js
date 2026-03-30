import "./globals.css";

export const metadata = {
  title: "Bridgette Swanson | Executive Assistant & Operations Professional",
  description:
    "Executive-level support refined in luxury environments. Six years of keeping operations seamless for executives, business owners, and high-net-worth clients.",
  openGraph: {
    title: "Bridgette Swanson | Executive Assistant",
    description:
      "Executive-level support refined in luxury environments. Based in South Florida.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
