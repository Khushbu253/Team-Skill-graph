Team Skill Matrix Graph

This project is an interactive Team Skill Matrix visualization built using Next.js, TypeScript, and Cytoscape.js.
It displays team members, their skills, and proficiency levels using a graph interface.

Tech Stack

Next.js

TypeScript

Cytoscape.js

localStorage

Features

Graph visualization of people and skills

Edges show proficiency levels (learning, familiar, expert)

Click nodes to view details

Add, edit, and delete people, skills, and connections

Data persists using localStorage

Seed data loaded from CSV on first run

Installation

Clone the repository

git clone https://github.com/your-username/team-skill-matrix.git

Go to the project directory

cd team-skill-matrix

Install dependencies

npm install

Run the development server

npm run dev

Open in browser

http://localhost:3000
Seed Data

The application loads initial data from CSV files:

people.csv

skills.csv

connections.csv

If no data exists in localStorage, the seed data will populate the graph automatically.

Author

Khushbu Yadav