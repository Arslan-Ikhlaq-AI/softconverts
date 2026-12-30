import Contact from '@/components/site/contact';
import PageIntro from '@/components/site/page-intro';
import Reveal from '@/components/site/reveal';
import { ProjectCard, tints } from '@/components/site/work';
import { projects } from '@/data/site';

export default function WorkPage() {
    return (
        <>
            <PageIntro
                page="Work"
                title="Built, launched and *in use*"
                text="Three business systems and two client websites. Each case study shows the problem, what we built and the screens people work with."
            />
            <div className="mx-auto grid max-w-[1320px] gap-16 px-5 py-20 sm:px-8 lg:gap-24 lg:py-28">
                {projects.map((project, index) => (
                    <Reveal key={project.slug}>
                        <ProjectCard
                            project={project}
                            tint={tints[index]}
                            flipped={index % 2 === 1}
                            wide
                        />
                    </Reveal>
                ))}
            </div>
            <Contact />
        </>
    );
}
