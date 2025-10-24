import { getPinnedRepos, PinnedRepo } from "@/lib/github";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/ui/ProjectCard";

export default async function Home() {
  const pinnedRepos = await getPinnedRepos();

  return (
    <main className="flex flex-col min-h-screen">
      <Section>
        <div id="hero" className="flex flex-col items-center justify-center h-screen text-center">
          <h1 className="text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-6xl md:text-7xl">
            Mjavadhm
          </h1>
          <p className="max-w-md mx-auto mt-6 text-xl text-zinc-500 dark:text-zinc-400 sm:max-w-xl md:mt-8 md:text-2xl">
            I build creative solutions.
          </p>
        </div>
      </Section>

      <Section>
        <div id="about" className="text-center">
          <h2 className="text-4xl font-bold">About Me</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-zinc-600 dark:text-zinc-400">
            I'm a passionate developer with a love for creating innovative and
            user-friendly solutions. I am always eager to learn new technologies
            and take on challenging projects.
          </p>
        </div>
      </Section>

      <Section>
        <div id="projects" className="text-center">
          <h2 className="text-4xl font-bold">Projects</h2>
          <div className="grid grid-cols-1 gap-8 mt-8 sm:grid-cols-2 lg:grid-cols-3 px-8">
            {pinnedRepos.map((repo, i) => (
              <ProjectCard key={repo.name} repo={repo} index={i} />
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div id="contact" className="text-center">
          <h2 className="text-4xl font-bold">Contact</h2>
          <div className="mt-8 flex justify-center gap-8">
            <a href="mailto:smjavad82@gmail.com" className="text-lg underline">
              Email
            </a>
            <a href="https://t.me/javadhm1" className="text-lg underline">
              Telegram
            </a>
          </div>
        </div>
      </Section>
    </main>
  );
}
