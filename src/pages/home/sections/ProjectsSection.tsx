import ProjectCard from '../../../components/cards/ProjectCard'
import { portfolioService } from '../../../services/portfolioService'
import Reveal from '../../../components/ui/Reveal'
import SectionHeading from '../../../components/ui/SectionHeading'

export default function ProjectsSection() {
  const projects = portfolioService.getProjects()
  return (
    <section id="projects" className="section border-y border-line bg-blush/60">
      <div className="container-x">
        <SectionHeading label="Projects & contributions" title={<>Work I have <span className="text-rose">put to the test.</span></>}>
          Highlights from my roles and my graduation project, as described in my CV. Open any card for the details.
        </SectionHeading>

        <div className="grid items-start gap-6 md:grid-cols-2 lg:grid-cols-6">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.08} className={i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}>
              <ProjectCard project={p} featured={i < 2} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
