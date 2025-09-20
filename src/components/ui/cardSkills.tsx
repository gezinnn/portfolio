import { Skill } from "@/types/skill"

export default function CardSkills({ name, icon: Icon }: Skill) {
  return (
    <div className="flex flex-col items-center gap-2 border bordrounded-2xl">
      <Icon size={40} className="text-blue-500" />
      <p className="text-sm">{name}</p>
    </div>
  )
}
