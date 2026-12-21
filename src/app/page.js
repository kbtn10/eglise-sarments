import Navbar from "@/components/Navbar";

export const dynamic = 'force-dynamic';

import Hero from "@/components/Hero";
import Announcement from "@/components/Announcement";
import Paroisses from "@/components/Paroisses";
import QuickLinks from "@/components/QuickLinks";
import News from "@/components/News";
import Events from "@/components/Events";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { publicNews, publicAgenda } from "@/lib/public-news";

export default async function Home() {
  const [{ banner, home }, { upcoming }] = await Promise.all([
    publicNews().catch(() => ({ home: [] })),
    publicAgenda(),
  ])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Announcement post={banner} className="container mx-auto px-4 pt-8" />
        <QuickLinks />
        <News data={home} />
        <Events data={upcoming.slice(0, 3)} />
        <Paroisses />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
