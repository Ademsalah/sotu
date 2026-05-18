import Navbar from "./Navbar/Navbar";
import Footer from "./footer/Footer";
import ShopCart from "./shopCart/ShopCart";
import QuickView from "./ProductItem/QuickView";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col  ">
      <ShopCart />
      <Navbar />
      <QuickView />

      <main className="w-full  mx-auto  ">{children}</main>
      <Footer />
    </div>
  );
}
