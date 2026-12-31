import Image from "next/image";
import Navbar from "./Components/NavBar/page";
import Members from "./Members/page";
import Music from "./Music/page";
import Gig from "./Gig/page";
import Contact from "./Contact/page";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <section id="home" className="hero">
          <Image
            src="/Pahimakas-Home.png"
            alt="Pahimakas band members"
            fill
            priority
            sizes="100vw"
            className="hero-photo"
          />
          <div className="hero-fade" />
        </section>

        <div id="members" className="panel"><Members /></div>
        <div id="music" className="panel"><Music /></div>
        <div id="gig" className="panel"><Gig /></div>
        <div id="contact" className="panel"><Contact /></div>
      </main>
    </>
  );
}