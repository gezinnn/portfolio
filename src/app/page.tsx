import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";
import Hero from "@/components/sections/hero";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header/>

      <main className="flex-1 container mx-auto px-4 py-8">
        <Hero/>
      </main>

      <Footer/>
    </div>
  );
}
