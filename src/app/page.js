import { supabase } from "@/lib/supabase";
import Navbar from "@/components/Navbar";

export const dynamic = 'force-dynamic';

import Hero from "@/components/Hero";
import ChristmasScheduleLink from "@/components/ChristmasScheduleLink";
import Paroisses from "@/components/Paroisses";
import QuickLinks from "@/components/QuickLinks";
import News from "@/components/News";
import Events from "@/components/Events";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { withStaticNews } from "@/data/static-news";

export default async function Home() {
  // Récupération des news (la plus récente en premier)
  const { data: newsData } = await supabase
    .from('news')
    .select('*')
    .order('created_at', { ascending: false });

  // Récupération des événements (triés par date)
  const { data: eventsData } = await supabase
    .from('events')
    .select('*')
    .order('event_date', { ascending: true });

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ChristmasScheduleLink className="container mx-auto px-4 pt-8" />
        <QuickLinks />
        <Paroisses />
        {/* On passe les données aux composants via des props */}
        <News data={withStaticNews(newsData)} />
        <Events data={eventsData || []} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
