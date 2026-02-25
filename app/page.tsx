import Achivments from "@/components/layouts/Achivments";
import Calender from "@/components/layouts/Calender";
import Community from "@/components/layouts/Community";
import CommunityUpdates from "@/components/layouts/CommunityUpdates";
import Customer from "@/components/layouts/Customer";
import Hero from "@/components/layouts/Hero";
import OurClient from "@/components/layouts/OurClient";
import Unlock from "@/components/layouts/Unlock";


export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col mx-auto container   ">
     <Hero/>
     <OurClient/>
     <Community/>
     <Unlock/>
     <Achivments/>
     <Calender/>
     <Customer/>
     <CommunityUpdates/>
    </main>
  );
}
