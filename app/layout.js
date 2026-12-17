import { Roboto } from "next/font/google";
import "./globals.css";
// import StoreProvider from "@/store/redux/StoreProvider";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

export const metadata = {
  title: "Star Admin Panel",
  description: "Star Market Admin Panel",
  icons: { icon: "/cookie.png" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${roboto.className} antialiased`}>
        {children}
        {/* <StoreProvider>{children}</StoreProvider> */}
      </body>
    </html>
  );
}