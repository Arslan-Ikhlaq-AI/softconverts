import Contact from '@/components/site/contact';
import Hero from '@/components/site/hero';
import IndustriesOverview from '@/components/site/industries-overview';
import Platforms from '@/components/site/platforms';
import Process from '@/components/site/process';
import Questions from '@/components/site/questions';
import ServicesStack from '@/components/site/services-stack';
import StartingPoints from '@/components/site/starting-points';
import Statement from '@/components/site/statement';
import Work from '@/components/site/work';

export default function Home() {
    return (
        <>
            <Hero />
            <IndustriesOverview />
            <ServicesStack />
            <Work />
            <StartingPoints />
            <Platforms />
            <Statement />
            <Process />
            <Questions />
            <Contact />
        </>
    );
}
