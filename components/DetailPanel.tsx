"use client";

export default function DetailPanel({
  selectedNode,
  people,
  skills,
  connections
}: any) {

  if (!selectedNode) return null;

  // PERSON CLICKED
  if (selectedNode.type === "person") {

    const personSkills = connections
      .filter((c: any) => c.person_id === selectedNode.id)
      .map((c: any) => {
        const skill = skills.find((s: any) => s.id === c.skill_id);
        return {
          skill: skill?.name,
          proficiency: c.proficiency
        };
      });

    return (
      <div className="fixed right-0 top-0 w-80 h-full bg-white shadow-lg p-6 border-l">

        <h2 className="text-xl font-bold mb-2">{selectedNode.data.name}</h2>
        <p className="text-gray-500 mb-4">{selectedNode.data.role}</p>

        <h3 className="font-semibold mb-2">Skills</h3>

        <ul className="space-y-2">
          {personSkills.map((item: any, i: number) => (
            <li key={i} className="flex justify-between">
              <span>{item.skill}</span>
              <span className="text-sm text-gray-600">
                {item.proficiency}
              </span>
            </li>
          ))}
        </ul>

      </div>
    );
  }

  // SKILL CLICKED
  if (selectedNode.type === "skill") {

    const skillPeople = connections
      .filter((c: any) => c.skill_id === selectedNode.id)
      .map((c: any) => {
        const person = people.find((p: any) => p.id === c.person_id);
        return {
          name: person?.name,
          proficiency: c.proficiency
        };
      });

    return (
      <div className="fixed right-0 top-0 w-80 h-full bg-white shadow-lg p-6 border-l">

        <h2 className="text-xl font-bold mb-4">{selectedNode.data.name}</h2>

        <h3 className="font-semibold mb-2">Team Members</h3>

        <ul className="space-y-2">
          {skillPeople.map((item: any, i: number) => (
            <li key={i} className="flex justify-between">
              <span>{item.name}</span>
              <span className="text-sm text-gray-600">
                {item.proficiency}
              </span>
            </li>
          ))}
        </ul>

      </div>
    );
  }

  return null;
}