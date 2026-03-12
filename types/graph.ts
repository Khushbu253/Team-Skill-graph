export type Person = {
    id: string
    name: string
    role?: string
  }
  
  export type Skill = {
    id: string
    name: string
    category?: string
  }
  
  export type Connection = {
    person_id: string
    skill_id: string
    proficiency: "learning" | "familiar" | "expert"
  }