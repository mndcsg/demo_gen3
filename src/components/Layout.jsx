import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-brand-50 text-brand-800">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
