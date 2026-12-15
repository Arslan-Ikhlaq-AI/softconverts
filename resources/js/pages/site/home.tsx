import { Head } from '@inertiajs/react';
import Contact from '@/components/site/contact';
import Hero from '@/components/site/hero';
import IndustriesOverview from '@/components/site/industries-overview';
import Platforms from '@/components/site/platforms';
import Process from '@/components/site/process';
import Questions from '@/components/site/questions';
import ServicesStack from '@/components/site/services-stack';
import Statement from '@/components/site/statement';
import Work from '@/components/site/work';

export default function Home() {
    return (
        <>
            <Head title="System design, software development, SEO and marketing">
                <meta
                    head-key="description"
                    name="description"
                    content="SoftConverts designs software systems, builds web products and websites, and brings customers to them with SEO and marketing."
                />
            </Head>
            <Hero />
            <IndustriesOverview />
            <ServicesStack />
            <Work />
            <Platforms />
            <Statement />
            <Process />
            <Questions />
            <Contact />
        </>
    );
}
