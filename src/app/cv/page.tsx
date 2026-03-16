import {
  Briefcase,
  GraduationCap,
  Award,
  Download,
} from "lucide-react";

export default function CvPage() {
    const experiences = [
        {
      title: "Mobile App Development Intern",
      company: "Qualaces Inc.",
      period: "2025 - Present",
      description: [
        "Led development of a medical data extraction app",
        "Implemented React Native OCR libraries for text extraction",
        "Connected existing backend databases to the frontend application",
      ],
        }, 
    {
      title: "Advanced Repair Agent",
      company: "Best Buy Co, Inc.",
      period: "2022 - 2023",
      description: [
        "Diagnosed and repaired desktops, laptops, and mobile devices",
      ],
    },        
    ];
    
   const education = [
    {
      degree: "Bachelor of Computer Science",
      institution: "Arizona State University",
      period: "2018 - 2026",
      description:
        "Focus on Software Engineering and Architecture",
    },
    {
      degree: "Frontend Development Certificate",
      institution: "Promineo Tech",
      period: "2023 - 2024",
      description:
        "Focus on JavaScript, CSS, HTML, Bootstrap, and React Native",
    },
    {
      degree: "Backend Development Certificate",
      institution: "Promineo Tech",
      period: "2022 - 2023",
      description:
        "Focus on Java, SQL, Spring Boot, and Swagger API",
    },
  ];
    const skills = {
    Frontend: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Next.js",
    ],
    Backend: [
      "Node.js",
      "Python",
      "PostgreSQL",
      "MongoDB",
      "Java",
      "Spring Boot",
    ],
    Tools: ["Git", "Docker", "AWS", "Figma"],
    "Soft Skills": [
      "Team Leadership",
      "Communication",
      "Problem Solving",
      "Agile/Scrum",
    ],
  };   
return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-4xl text-gray-900 mb-2">
                Kent Ma
              </h1>
              <p className="text-xl text-gray-600">
                Full Stack Developer
              </p>
            </div>
                <a
                href="/cv/Kent-Ma-Resume.pdf"
                download
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Download size={20}/>
                Download CV
                </a>
          </div>
          <p className="text-gray-700 leading-relaxed">
            Experienced developer with a passion for creating
            elegant solutions to complex problems. Specialized
            in modern web technologies and mobile application design.
            Committed to writing clean, maintainable code and
            continuous learning.
          </p>
        </div>

        {/* Experience */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
              <Briefcase size={20} />
            </div>
            <h2 className="text-2xl text-gray-900">
              Work Experience
            </h2>
          </div>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="border-l-2 border-blue-200 pl-6 pb-6 last:pb-0"
              >
                <div className="flex flex-wrap justify-between items-start mb-2">
                  <h3 className="text-xl text-gray-900">
                    {exp.title}
                  </h3>
                  <span className="text-sm text-gray-500">
                    {exp.period}
                  </span>
                </div>
                <p className="text-blue-600 mb-3">
                  {exp.company}
                </p>
                <ul className="space-y-2">
                  {exp.description.map((item, i) => (
                    <li
                      key={i}
                      className="text-gray-700 flex items-start"
                    >
                      <span className="text-blue-600 mr-2">
                        •
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center text-green-600">
              <GraduationCap size={20} />
            </div>
            <h2 className="text-2xl text-gray-900">
              Education
            </h2>
          </div>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <div
                key={index}
                className="border-l-2 border-green-200 pl-6"
              >
                <div className="flex flex-wrap justify-between items-start mb-2">
                  <h3 className="text-xl text-gray-900">
                    {edu.degree}
                  </h3>
                  <span className="text-sm text-gray-500">
                    {edu.period}
                  </span>
                </div>
                <p className="text-green-600 mb-2">
                  {edu.institution}
                </p>
                <p className="text-gray-700">
                  {edu.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div className="bg-white rounded-xl shadow-sm p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600">
              <Award size={20} />
            </div>
            <h2 className="text-2xl text-gray-900">
              Skills & Expertise
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <h3 className="text-lg text-gray-900 mb-3">
                  {category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}