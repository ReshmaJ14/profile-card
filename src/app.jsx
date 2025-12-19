import React from "react";

let skills = [
  { name: "HTML", color: "red", level: "Advanced" },
  { name: "CSS", color: "green", level: "Intermediate" },
  { name: "JavaScript", color: "blue", level: "Advanced" },
  { name: "Git and GitHub", level: "Intermediate", color: "#E84F33" },
  { name: "React", level: "Intermediate", color: "#60DAFB" },
  { name: "Web Design", level: "beginner", color: "#91ec48ff" },
];

export default function App() {
  return (
    <>
      <div className="card">
        <Avatar imgSrc="./src/rj.jpg" altName="image" />
        <Intro />
        <Skilllist skills={skills} />
      </div>
    </>
  );
}

export function Avatar({ imgSrc, altName }) {
  return (
    <>
      <img src={imgSrc} alt={altName} className="avatar" />
    </>
  );
}
export function Intro() {
  return (
    <>
      <div>
        <h1>Reshma Janvalkar</h1>
        <p>
          Hello, I am skilled in web technologies like HTML,CSS,JavaScript. My
          hobbies include trekking,swimming etc.
        </p>
      </div>
    </>
  );
}
export function Skilllist({ skills }) {
  return (
    <>
      <ul className="skill-list">
        {skills.map(({ name, color, level }) => (
          <li className="skill" style={{ backgroundColor: color }} key={name}>
            {name} {<Skill level={level} />}
          </li>
        ))}
      </ul>
    </>
  );
}
export function Skill({ level }) {
  return (
    <>
      <span>
        {level} {level === "beginner" && "👶"}
        {level === "Intermediate" && "👍"}
        {level === "Advanced" && "💪"}
      </span>
    </>
  );
}
