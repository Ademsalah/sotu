import Banner from "./client/components/Home/banners/Banner";
import FlashSales from "./client/components/Home/flashSales/FlashSales";
import Show from "./client/components/Home/Show/Show";
import Header from "./client/components/Home/header/Header";
import NewArrial from "./client/components/Home/NewArrial/NewArrial";
import ChooseUs from "./client/components/Home/ChooseUs/ChooseUs";
import Testimonial from "./client/components/Home/Testimonial/Testimonial";
import WhoWeAre from "./client/components/Home/whoweare/WhoWeAre";
import Contact from "./client/components/Home/contact/Contact";

export default function Home() {
  return (
    <div className="w-full overflow-hidden px-4 sm:px-0">
      <Header />
      <Banner />
      <Show />
      <NewArrial />
      <FlashSales />
      <ChooseUs />
      <Testimonial />
      <WhoWeAre />
      <Contact />
    </div>
  );
}
