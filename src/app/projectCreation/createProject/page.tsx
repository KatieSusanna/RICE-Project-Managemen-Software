'use client'
import { useState, useContext } from "react"
import { X } from 'lucide-react'
import { useRouter } from "next/navigation"
import { TeamContext } from "../layout"
  
export default function CreateProject() {

  const [input, setInput] = useState("");
  const { teamMembers, setTeamMembers } = useContext(TeamContext); ///access context variables
  const [organisation, setOrganisation] = useState("");
  const [visibility, setVisibility] = useState("private");


  const teamOptions = [
"Aelin Galathynius",
"Rowan Whitethorn",
"Manon Blackbeak",
"Dorian Havilliard",
"Chaol Westfall",
"Lysandra Ennar",
"Aedion Ashryver",
"Elide Lochan",
"Lorcan Salvaterre",
"Fenrys Moonbeam",
"Rhysand",
"Feyre Archeron",
"Azriel",
"Cassian",
"Mor",
"Amren",
"Nesta Archeron",
"Elain Archeron",
"Tamlin",
"Lucien Vanserra",
"Violet Sorrengail",
"Xaden Riorson",
"Rhiannon Matthias",
"Imogen Cardoso",
"Andarna",
"Tairn",
"Elspeth Spindle",
"Ravyn Yew",
"Elm",
"Emory Yew",
"Ilara Yew",
"Knight of Mirrors",
"Knight of Masks",
"Ronan Spindle",
"Finnian Grey",
"Rin Fang",

];

  const organisations = [
    { id: 1, name: "Acme Corp" },
    { id: 2, name: "Beta Industries" },
    { id: 3, name: "Gamma Labs" }
  ];

  const filteredOptions = teamOptions.filter(
    option =>
      option.toLowerCase().includes(input.toLowerCase()) &&
      !teamMembers.includes(option)
  );

  const router = useRouter();

  return (
    <div className="flex justify-center py-2    ">
      <div className="w-[480px] shadow-sm rounded-2xl p-8 flex flex-col gap-10">

        <h1 className="text-3xl font-bold text-center">Create Project</h1>

        
        <section className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">Project Title</label>
            <input
              id="projectTitle"
              type="text"
              placeholder="Project Title"
              className="p-3 border border-gray-300 rounded-xl bg-gray-50"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">Project Description</label>
            <input
              id="projectDescription"
              type="text"
              placeholder="Project Description"
              className="p-3 border border-gray-300 rounded-xl bg-gray-50"
            />
          </div>
        </section>

        
        <section className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">Organisation</label>
          <select
            id="organisation"
            value={organisation}
            onChange={(e) => setOrganisation(e.target.value)}
            className="p-3 border border-gray-300 rounded-xl bg-gray-50"
          >
            <option value="" disabled>Select an organisation</option>
            {organisations.map((org) => (
              <option key={org.id} value={org.id}>
                {org.name}
              </option>
            ))}
          </select>
        </section>

        
        <section className="flex flex-col gap-3">
          <label className="text-sm font-medium text-gray-700">Team Members</label>

          <div className="flex flex-wrap gap-2">
            {teamMembers.map((member) => (
              <div
                key={member}
                className="flex items-center gap-2 bg-gray-200 text-gray-800 rounded-full px-3 py-1 text-sm"
              >
                {member}
                <button
                  onClick={() =>
                    setTeamMembers(teamMembers.filter((m) => m !== member))
                  }
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>

          <input
            id="projectTeamMembers"
            placeholder="Add team members"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="p-2 border border-gray-300 rounded-xl bg-gray-50"
          />

          {input && (
        <ul className="">
            {filteredOptions.map((option) => (
                <li
                    key={option}
                    onClick={() => {
                        setTeamMembers([...teamMembers, option])
                        setInput("")
                    }}
                >
                    {option}
                </li>
            ))}
        </ul>
    )}
        </section>

        
        <section className="flex flex-col gap-3">
          <label className="text-sm font-medium text-gray-700">Visibility</label>

          <div className="flex flex-col gap-3">

            {[
              {
                key: "private",
                title: "Private",
                desc: "Only project members can see this project."
              },
              {
                key: "internal",
                title: "Internal",
                desc: "Anyone in the organisation can view this project."
              },
              {
                key: "public",
                title: "Public",
                desc: "Visible to all users on the platform."
              }
            ].map((item) => (
              <label
                key={item.key}
                className={`rounded-xl p-4 cursor-pointer flex items-start gap-3 border transition 
                  ${
                    visibility === item.key
                      ? "border-blue-400 bg-blue-50 ring-2 ring-blue-300"
                      : "border-gray-300 bg-gray-50"
                  }`}
              >
                <input
                  type="radio"
                  name="visibility"
                  value={item.key}
                  checked={visibility === item.key}
                  onChange={() => setVisibility(item.key)}
                  className="hidden"
                />

                <span
                  className={`w-4 h-4 rounded-full border flex items-center justify-center mt-1
                    ${
                      visibility === item.key
                        ? "border-blue-500"
                        : "border-gray-400"
                    }`}
                >
                  {visibility === item.key && (
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  )}
                </span>

                <div>
                  <div className="font-medium text-gray-900">{item.title}</div>
                  <div className="text-sm text-gray-600">{item.desc}</div>
                </div>
              </label>
            ))}
          </div>
        </section>

        
        <div className="flex justify-end">
          <button className="bg-blue-400 text-slate-950 font-bold py-2 px-6 rounded-xl"
            onClick={() => router.push(`/projectCreation/assignRoles`)}
          
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
