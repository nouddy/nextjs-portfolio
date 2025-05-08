import Image from "next/image";
import socials from "./utils/social";
import { SocialIcon } from "react-social-icons";
import { BackgroundGradient } from "../components/ui/background-gradient";

export default function SocialSection() {

    return (
        <div className="flex flex-col items-center justify-center md:flex-row space-y-4 md:space-x-4 md:space-y-0 m-5">
            {socials.map((socials) => (
                <BackgroundGradient key={socials.id} className="flex items-center rounded-[22px] max-w-lg  min-h-[20px] bg-white dark:bg-zinc-900 overflow-hidden bg-gray-200 m-[0.3] p-4">
                <SocialIcon network={socials.name} url={socials.link} />
                <div className="px-6 py-4 m-4">
                    <p className="text-white-700 text-base" id="project_desc">{socials.username}</p>
            </div>
            </BackgroundGradient>
      ))}
    </div>
  );
}