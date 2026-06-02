export default function Experiences() {
  const experiences = [
    {
      title: "Camarines Sur Polytechnic Colleges",
      degree: "Bachelor of Science in Computer Science",
      period: "2023 - 2027",
      description: "Currently pursuing a degree in Computer Science, where I continue to develop skills in programming, UI design, problem-solving, digital creativity, and technology-based project development.",
      description1: "Through academic projects and collaborative activities, I have gained experience in design, content creation, and organizing technical tasks in both individual and team environments."
    },
    {
      title: "Data Structures and Algorithms Narrative Video Project",
      degree: "Director & Video Editor",
      period: "2025",
      description: "A narrative-based academic project developed for Data Structures and Algorithms, combining storytelling and technical concepts to present problem-solving through decision trees and logical analysis.",
      description1: "The project strengthened my creativity, collaboration, video production, and ability to communicate complex ideas in an engaging and understandable way."
    },
    {
      title: "Computer Science Software Fest 2026",
      degree: "Project Head & UI Designer",
      period: "2026",
      description: "A collaborative software development project presented during the Computer Science Software Fest, where I served as the Project Lead and UI Designer. ",
      description1: "The project focused on creating a visually engaging and user-friendly anime streaming application, allowing me to strengthen my leadership, interface design, teamwork, and project management skills."
    },
    {
      title: "Natural Language Processing Problem Project Proposal",
      degree: "Graphic Designer",
      period: "2026",
      description: "A research-based academic project focused on developing and proposing solutions for real-world Natural Language Processing problems through technical research, implementation planning, and poster presentation.",
      description1: "As the Graphic Designer, I was responsible for creating visually organized infographics and poster presentation materials that effectively summarized the project’s methodology, objectives, and research findings."
    },
  ]
  return(
    <main className="min-h-screen flex flex-col justify-center gap-15 bg-[#3e000d] px-30 py-10">
      <h1 className="text-6xl font-bold text-[#feebd1] text-center">Academic Journey and Experiences</h1>
      <div className="grid grid-cols-4 gap-6 mt-10">
        {experiences.map((experience, index) => 
          <div key={index} className="border-4 border-black pt-16 px-4 pb-4 rounded-4xl bg-[#feebd1] text-[#3e000d] relative">
            <div className="absolute top-3 left-3 bg-[#3e000d] text-[#feebd1] py-2 px-4 rounded-4xl">
              <p className="text-xs font-bold">{experience.period}</p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-bold text-center">{experience.title}</p>
              <h1 className="text-xl font-bold text-center">{experience.degree}</h1>
            </div>
            <div className="space-y-2 text-justify mt-4 tracking-wide indent-6 px-2 text-sm">
              <p>{experience.description}</p>
              <p>{experience.description1}</p>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}