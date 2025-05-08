import Link from 'next/link';
import Image from 'next/image';
import ProjectsSection from './projects';
import { TypewriterEffect } from '@/components/ui/typewriter-effect';
import { BackgroundGradientAnimation } from '@/components/ui/background-gradient-animation';
import SocialSection from './socials';
import SkillSection from './skills';

const words = [
  {
    text: "hello_i_am",
  },
  
  {
    text: "_dino",
    className: "text-indigo-500 dark:text-indigo-500"
  }

];


export default function Home() {
  return (
   
    <div className="relative  flex flex-col justify-start items-center">

    
      {/* About Me */}
      <div className="mt-20 p-6  rounded-lg text-center w-full max-w-4xl" id='container'>
        <h1 className="text-5xl font-semibold text-white text-shadow-lg/50 text-shadow-indigo-500 tracking-wide text-base/8" >
          <TypewriterEffect words={words} />
        </h1>
        <h1 className="text-5xl font-semibold text-white text-shadow-lg/50 text-shadow-indigo-500 tracking-wide text-base/8 m-2" >
          A 18yo boy on my way to become a fullstack developer.
        </h1> 

        <br/>
    
        <h1 className="font-semibold text-indigo-500 text-shadow-lg/50 text-shadow-indigo-500 tracking-wide text-base/8" id='idk' >
          P R O JE C T S
        </h1> 
      </div>

      {/* Cards */}

      <ProjectsSection key='projects'/>

      {/* Sociale */}

      <h1 className="font-semibold text-indigo-500 text-shadow-lg/50 text-shadow-indigo-500 tracking-wide text-base/8 my-7" id='idk' >
          S K I L L S
      </h1> 
      <SkillSection key='skills'/>
      <h1 className="font-semibold text-indigo-500 text-shadow-lg/50 text-shadow-indigo-500 tracking-wide text-base/8 my-7" id='idk' >
          S O C I A L
      </h1> 
      <SocialSection key='socials'/>
    </div>
  );
}
