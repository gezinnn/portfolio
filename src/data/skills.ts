import { Skill } from "@/types/skill"
import { SiJavascript, SiTypescript, SiReact, SiNodedotjs, SiMongodb } from "react-icons/si";


const skills: Skill[] = [
  { name: "JavaScript", icon: SiJavascript },
  { name: "TypeScript",icon: SiTypescript },
  { name: "React / Next.js", icon: SiReact },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "SQL / NoSQL", icon: SiMongodb },
]

export default skills