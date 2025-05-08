import skills from "./utils/skills";
import { AppProgressBar as ProgressBar } from 'next-nprogress-bar';

export default function SkillSection() {

    return (
    <div className="flex flex-col gap-2 items-center w-full max-w-2xl">
      {skills.map((skill) => (
        <div key={skill.id} className="w-full">
          <div className="flex justify-between mb-1">
            <span id="skill_name" className="text-base font-medium text-white">{skill.name}</span>
            <span id="skill_name" className="text-sm font-medium text-indigo-700">{skill.value}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-4">
            <div
              className="bg-indigo-700 h-4 rounded-full"
              style={{ width: `${skill.value}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
}