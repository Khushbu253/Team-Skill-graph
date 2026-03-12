"use client";

import { useEffect, useState } from "react";
import GraphCanvas from "../components/GraphCanvas";
import {
  people as seedPeople,
  skills as seedSkills,
  connections as seedConnections
} from "../lib/seedData";

export default function Home() {

const [people,setPeople] = useState<any[]>([]);
const [skills,setSkills] = useState<any[]>([]);
const [connections,setConnections] = useState<any[]>([]);

const [nodes,setNodes] = useState<any[]>([]);
const [edges,setEdges] = useState<any[]>([]);

const [selectedNode,setSelectedNode] = useState<any>(null);

const [showInfoPopup,setShowInfoPopup] = useState(false);
const [showEditPopup,setShowEditPopup] = useState(false);

const [popupPosition,setPopupPosition] = useState({x:0,y:0});

const [editIcon,setEditIcon] = useState<any>(null);

const [editName,setEditName] = useState("");
const [editRole,setEditRole] = useState("");
const [editCategory,setEditCategory] = useState("");
const [showAddMenu,setShowAddMenu] = useState(false)

const [showAddPerson,setShowAddPerson] = useState(false)
const [showAddSkill,setShowAddSkill] = useState(false)
const [showAddConnection,setShowAddConnection] = useState(false)

/* form states */

const [personName,setPersonName] = useState("")
const [personRole,setPersonRole] = useState("")

const [skillName,setSkillName] = useState("")
const [skillCategory,setSkillCategory] = useState("")

const [connPerson,setConnPerson] = useState("")
const [connSkill,setConnSkill] = useState("")
const [connLevel,setConnLevel] = useState("")

/* LOAD DATA */

useEffect(()=>{

const storedPeople = localStorage.getItem("people");
const storedSkills = localStorage.getItem("skills");
const storedConnections = localStorage.getItem("connections");

setPeople(storedPeople ? JSON.parse(storedPeople) : seedPeople);
setSkills(storedSkills ? JSON.parse(storedSkills) : seedSkills);
setConnections(storedConnections ? JSON.parse(storedConnections) : seedConnections);

},[]);

/* SAVE DATA */

useEffect(()=>{

localStorage.setItem("people",JSON.stringify(people));
localStorage.setItem("skills",JSON.stringify(skills));
localStorage.setItem("connections",JSON.stringify(connections));

},[people,skills,connections]);

/* BUILD GRAPH */

useEffect(()=>{

const personNodes = people.map((p:any)=>({
id:p.id,
type:"person",
data:p
}));

const skillNodes = skills.map((s:any)=>({
id:s.id,
type:"skill",
data:s
}));

const graphEdges = connections.map((c:any,i:number)=>({
id:"e"+i,
source:c.person_id,
target:c.skill_id,
label:c.proficiency
}));



setNodes([...personNodes,...skillNodes]);
setEdges(graphEdges);

},[people,skills,connections]);

/* NODE CLICK */

const handleNodeClick = (event:any,node:any)=>{

const data = node.data();

setSelectedNode({
id:node.id(),
type:data.type,
data
});

const pos = node.renderedPosition();

setPopupPosition({
x:pos.x + 20,
y:pos.y
});

setShowInfoPopup(true);
setShowEditPopup(false);

};

/* EDIT ICON HOVER */

const showEditIcon = (data:any)=>{
setEditIcon(data);
};

const hideEditIcon = ()=>{
setEditIcon(null);
};

/* OPEN EDIT POPUP */

const openEditPopup = (node:any)=>{

setEditIcon(null);

const data = node.data();

setSelectedNode({
id:node.id(),
type:data.type,
data
});

if(data.type==="person"){
setEditName(data.name);
setEditRole(data.role || "");
}

if(data.type==="skill"){
setEditName(data.name);
setEditCategory(data.category || "");
}

const pos = node.renderedPosition();

setPopupPosition({
x:pos.x + 20,
y:pos.y
});

setShowEditPopup(true);
setShowInfoPopup(false);

};

/* UPDATE NODE */

const updateNode = ()=>{

if(!selectedNode) return;

if(selectedNode.type==="person"){

setPeople(prev =>
prev.map(p =>
p.id===selectedNode.id
? {...p,name:editName,role:editRole}
:p
)
);

}

if(selectedNode.type==="skill"){

setSkills(prev =>
prev.map(s =>
s.id===selectedNode.id
? {...s,name:editName,category:editCategory}
:s
)
);

}

setShowEditPopup(false);

};

/* DELETE NODE */

const deleteNode = ()=>{

if(!selectedNode) return;

setConnections(prev =>
prev.filter(c =>
c.person_id!==selectedNode.id &&
c.skill_id!==selectedNode.id
)
);

setPeople(prev=>prev.filter(p=>p.id!==selectedNode.id));
setSkills(prev=>prev.filter(s=>s.id!==selectedNode.id));

setShowEditPopup(false);

};

/* DETAIL DATA */

let personSkills:any[] = [];
let skillPeople:any[] = [];

if(selectedNode){

if(selectedNode.type === "person"){

personSkills = connections
.filter(c => c.person_id === selectedNode.id)
.map(c =>{

const skill = skills.find(s => s.id === c.skill_id);



return {
skillName: skill?.name || "Unknown",
proficiency: c.proficiency
};

});

}

if(selectedNode.type === "skill"){

skillPeople = connections
.filter(c => c.skill_id === selectedNode.id)
.map(c =>{

const person = people.find(p => p.id === c.person_id);

return {
personName: person?.name || "Unknown",
proficiency: c.proficiency
};

});

}

}

/* OUTSIDE CLICK CLOSE */

useEffect(()=>{

const closePopup = (e:any)=>{

if(e.target.closest(".popup")) return;

setShowInfoPopup(false);
setShowEditPopup(false);

};

document.addEventListener("mousedown",closePopup);

return ()=>{
document.removeEventListener("mousedown",closePopup);
};

},[]);
/* ADD PERSON */

const handleAddPerson = ()=>{

    if(!personName) return
    
    setPeople(prev=>[
    ...prev,
    {
    id:"p"+Date.now(),
    name:personName,
    role:personRole
    }
    ])
    
    setPersonName("")
    setPersonRole("")
    setShowAddPerson(false)
    
    }
    
    /* ADD SKILL */
    
    const handleAddSkill = ()=>{
    
    if(!skillName) return
    
    setSkills(prev=>[
    ...prev,
    {
    id:"s"+Date.now(),
    name:skillName,
    category:skillCategory
    }
    ])
    
    setSkillName("")
    setSkillCategory("")
    setShowAddSkill(false)
    
    }
    
    /* ADD CONNECTION */
    
    const handleAddConnection = ()=>{
    
    if(!connPerson || !connSkill || !connLevel) return
    
    setConnections(prev=>[
    ...prev,
    {
    person_id:connPerson,
    skill_id:connSkill,
    proficiency:connLevel
    }
    ])
    
    setConnPerson("")
    setConnSkill("")
    setConnLevel("")
    setShowAddConnection(false)
    
    }

return (<>
{/* GRAPH HEADER */}

<div className="flex items-center justify-between px-6 py-3 bg-white border-b">

<h2 className="text-lg font-semibold">
Team Skill Graph
</h2>

<div className="relative">

<button
className="bg-indigo-600 text-white px-3 py-1 rounded flex items-center"
onClick={()=>setShowAddMenu(!showAddMenu)}
>
+
</button>

{showAddMenu && (

<div className="absolute right-0 mt-2 w-44 bg-white border rounded shadow z-50">

<button
className="w-full text-left px-3 py-2 hover:bg-gray-100"
onClick={()=>{
setShowAddPerson(true)
setShowAddMenu(false)
}}
>
Add Person
</button>

<button
className="w-full text-left px-3 py-2 hover:bg-gray-100"
onClick={()=>{
setShowAddSkill(true)
setShowAddMenu(false)
}}
>
Add Skill
</button>

<button
className="w-full text-left px-3 py-2 hover:bg-gray-100"
onClick={()=>{
setShowAddConnection(true)
setShowAddMenu(false)
}}
>
Add Connection
</button>

</div>

)}

</div>

</div>
<div className="relative w-full h-screen z-0">

{/* GRAPH */}

<GraphCanvas
nodes={nodes}
edges={edges}
onNodeClick={handleNodeClick}
showEditIcon={showEditIcon}
hideEditIcon={hideEditIcon}
openEditPopup={openEditPopup}
/>

{/* EDIT ICON */}

{editIcon && (

<div
style={{
position:"absolute",
left:editIcon.x,
top:editIcon.y,
zIndex:2000
}}
>

<div
className="bg-white shadow-lg rounded-full w-9 h-9 flex items-center justify-center cursor-pointer border"
onClick={(e)=>{
e.stopPropagation();
openEditPopup(editIcon.node);
}}
>
✎
</div>

</div>

)}

{/* INFO POPUP */}

{showInfoPopup && selectedNode && (

<div
className="popup absolute bg-white shadow-lg rounded-lg p-4 w-72 border max-h-80 overflow-y-auto"
style={{
left:popupPosition.x,
top:popupPosition.y,
zIndex:3000
}}
>

<h3 className="font-semibold mb-3">
{selectedNode.type==="person" ? "Person Details" : "Skill Details"}
</h3>

{selectedNode.type==="person" && (

<div>

<p className="mb-2"><b>Name:</b> {selectedNode.data.name}</p>
<p className="mb-3"><b>Role:</b> {selectedNode.data.role}</p>

<h4 className="font-medium mb-1">Skills</h4>

{personSkills.length === 0 && (
<p className="text-sm text-gray-500">No skills found</p>
)}

<ul className="text-sm space-y-1">

{personSkills.map((s,i)=>(
<li key={i} className="flex justify-between">
<span>{s.skillName}</span>
<span className="text-indigo-600">{s.proficiency}</span>
</li>
))}

</ul>

</div>

)}

{selectedNode.type==="skill" && (

<div>

<p className="mb-3"><b>Skill:</b> {selectedNode.data.name}</p>
<p className="mb-3"><b>Category:</b> {selectedNode.data.category}</p>

<h4 className="font-medium mb-1">Team Members</h4>

{skillPeople.length === 0 && (
<p className="text-sm text-gray-500">No team members</p>
)}

<ul className="text-sm space-y-1">

{skillPeople.map((p,i)=>(
<li key={i} className="flex justify-between">
<span>{p.personName}</span>
<span className="text-indigo-600">{p.proficiency}</span>
</li>
))}

</ul>

</div>

)}

</div>

)}

{/* EDIT POPUP */}

{showEditPopup && selectedNode && (

<div
className="popup absolute bg-white shadow-xl rounded-lg p-4 w-64 border"
style={{
left:popupPosition.x,
top:popupPosition.y,
zIndex:3000
}}
>

<h3 className="font-semibold mb-2">
{selectedNode.type==="person" ? "Edit Person" : "Edit Skill"}
</h3>

<input
className="border p-2 w-full mb-2"
value={editName}
onChange={(e)=>setEditName(e.target.value)}
/>

{selectedNode.type==="person" && (

<input
className="border p-2 w-full mb-2"
value={editRole}
onChange={(e)=>setEditRole(e.target.value)}
placeholder="Role"
/>

)}

{selectedNode.type==="skill" && (

<input
className="border p-2 w-full mb-2"
value={editCategory}
onChange={(e)=>setEditCategory(e.target.value)}
placeholder="Category"
/>

)}

<div className="flex justify-between mt-3">

<button
className="bg-blue-500 text-white px-3 py-1 rounded"
onClick={updateNode}
>
Update
</button>

<button
className="bg-red-500 text-white px-3 py-1 rounded"
onClick={deleteNode}
>
Delete
</button>

</div>

</div>

)}

</div>
{showAddPerson && (

<div className="popup absolute top-24 left-6 bg-white border shadow p-4 rounded w-64">

<h3 className="font-semibold mb-2">Add Person</h3>

<input
className="border p-2 w-full mb-2"
placeholder="Name"
value={personName}
onChange={(e)=>setPersonName(e.target.value)}
/>

<input
className="border p-2 w-full mb-3"
placeholder="Role"
value={personRole}
onChange={(e)=>setPersonRole(e.target.value)}
/>

<button
className="bg-indigo-600 text-white px-3 py-1 rounded"
onClick={handleAddPerson}
>
Add
</button>

</div>

)}
{showAddSkill && (

<div className="popup absolute top-24 left-6 bg-white border shadow p-4 rounded w-64">

<h3 className="font-semibold mb-2">Add Skill</h3>

<input
className="border p-2 w-full mb-2"
placeholder="Skill Name"
value={skillName}
onChange={(e)=>setSkillName(e.target.value)}
/>

<input
className="border p-2 w-full mb-3"
placeholder="Category"
value={skillCategory}
onChange={(e)=>setSkillCategory(e.target.value)}
/>

<button
className="bg-indigo-600 text-white px-3 py-1 rounded"
onClick={handleAddSkill}
>
Add
</button>

</div>

)}
{showAddConnection && (

<div className="popup absolute top-24 left-6 bg-white border shadow p-4 rounded w-64">

<h3 className="font-semibold mb-2">Add Connection</h3>

<select
className="border p-2 w-full mb-2"
value={connPerson}
onChange={(e)=>setConnPerson(e.target.value)}
>
<option value="">Select Person</option>

{people.map(p=>(
<option key={p.id} value={p.id}>
{p.name}
</option>
))}

</select>

<select
className="border p-2 w-full mb-2"
value={connSkill}
onChange={(e)=>setConnSkill(e.target.value)}
>
<option value="">Select Skill</option>

{skills.map(s=>(
<option key={s.id} value={s.id}>
{s.name}
</option>
))}

</select>

<select
className="border p-2 w-full mb-3"
value={connLevel}
onChange={(e)=>setConnLevel(e.target.value)}
>
<option value="">Select Proficiency</option>
<option value="learning">Learning</option>
<option value="familiar">Familiar</option>
<option value="expert">Expert</option>
</select>

<button
className="bg-indigo-600 text-white px-3 py-1 rounded"
onClick={handleAddConnection}
>
Add
</button>

</div>

)}
</>
);

}