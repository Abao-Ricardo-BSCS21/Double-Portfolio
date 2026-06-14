import DualProfileSection from "@/components/home/DualProfileSection";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <DualProfileSection />
      <Footer variant="home" />
    </>
  );
}
