import { getProjects } from '@/lib/projects';
import { PageTransition } from '@/components/PageTransition';
import { ProjectCard } from '@/components/ProjectCard';

export const metadata = { title: 'Projects' };

export const revalidate = 600;

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <PageTransition>
      <section className="mx-auto max-w-6xl px-6">
        <header className="mb-12 space-y-4 text-center md:text-left">
          <h1 className="section-title">Projects</h1>
          <p className="section-subtitle">Automation-led initiatives with cloud-native reliability and developer experience in mind.</p>
        </header>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.length ? projects.map((project) => <ProjectCard key={project.id} project={project} />) : <p className="text-white/60">No projects yet.</p>}
        </div>
      </section>
    </PageTransition>
  );
}
