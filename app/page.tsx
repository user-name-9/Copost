'use client';

import CompanyLogosMarquee from "./components/CompanyLogosMarquee2";
import CreateContentSection from "./components/CreateContentSection8";
import EmployeeSimulator from "./components/EmployeeSimulator5";
import Header from "./components/Header";
import Herosection from "./components/Herosection";
import HighlightRibbon from "./components/HighlightRibbon6";
import LinkedInContentSection from "./components/LinkedInContentSection3";
import PlanYourContent from "./components/PlanYourContent7";
import SocialProofSection from "./components/SocialProofialSection4";
import BoostSection from "./components/BoostSection9";



import Apporved from "./components/Apporved11";
import FaqSection from "./components/FaqSection12";
import LastSection from "./components/LastSection14"
import Footer from "./components/Footer";
import TeamPricing from "./components/TeamPricing10";


export default function Home() {

  return (
    <main className="min-h-screen" style={{ position: "relative" }}>
      
      <div className="fixed top-0 left-0 right-0 z-50 w-full bg-white shadow-sm">
        <Header className="h-16" />
      </div>

      <Herosection />
      <CompanyLogosMarquee/>
      <LinkedInContentSection/>
       <SocialProofSection/>

      <EmployeeSimulator/>
      <HighlightRibbon/>
      <PlanYourContent/>
      <CreateContentSection/>
      <BoostSection/>
      <TeamPricing/>

      <Apporved/>
      <FaqSection/>
     <LastSection/>
      <Footer/>

    </main>
  );
}
