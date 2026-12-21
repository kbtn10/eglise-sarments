import { supabase } from "@/lib/supabase";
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
import { publicNews } from "@/lib/public-news";
import { agendaSections } from "@/lib/publications.mjs";

export default async function Home() {
  const [{ banner, home }, { data: events }] = await Promise.all([
    publicNews().catch(() => ({ home: [] })),
    supabase.from("events").select("*").order("event_date"),
  ])
  const { upcoming } = agendaSections(events || [])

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
