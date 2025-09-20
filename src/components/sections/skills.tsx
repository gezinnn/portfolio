import skills from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="py-12">
      <h2 className="text-3xl font-bold mb-6 text-center">Habilidades</h2>
      <ul className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        {skills.map((skill, i) => {
          const Icon = skill.icon;
          return (
            <li
              key={i}
              className="flex flex-col items-center p-4 bg-gray-100 rounded-lg"
            >
              <Icon size={40} />
              <span className="mt-2">{skill.name}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
