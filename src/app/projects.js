import Image from "next/image";
import projects from "./utils/projects";
import { BackgroundGradient } from "../components/ui/background-gradient";

export default function ProjectsSection() {

    return (
        <div className="flex flex-col md:flex-row space-y-4 md:space-x-4 md:space-y-0">
            {projects.map((project) => (
                <BackgroundGradient key={project.id} className="rounded-[22px] max-w-lg  min-h-[420px] bg-white dark:bg-zinc-900 overflow-hidden bg-gray-200 m-[0.3] p-4">
                <Image
                    src={project.image}
                    width={500}
                    height={500}
                    alt={project.title}
                    className="rounded-[22px] w-full h-48 w-96 object-cover"
                />
                <div className="px-6 py-4 m-4">
                    <p className="text-white-700 text-base" id="project_desc">{project.description}</p>
                    <div className="pt-2">
                    {project.tags.map((tag, index) => (
                        <span
                        key={index}
                        className="inline-block bg-indigo-400 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2 shadow-lg"
                        >
                        {tag}
                        </span>
                    ))}
                    </div>
            </div>
            </BackgroundGradient>
      ))}
    </div>
  );
}