// import { useState } from "react";
// import ResumeRightContent from "./ResumeRightContent";
// import ResumeExperience from "./ResumeExperience";
// import ResumeEducation from "./ResumeEducation";
// import ResumeSkills from "./ResumeSkills";
// import DarkMode from "./DarkMode";
// import { motion } from "framer-motion";
// const Resume = ({ handleDarkMode, theme }) => {
//   const [experience, setExperience] = useState(true);
//   const [education, setEducation] = useState(false);
//   const [skills, setSkills] = useState(false);

//   const handleExperience = () => {
//     if (!experience) {
//       setExperience(!experience);
//     }
//     setEducation(false);
//     setSkills(false);
//   };
//   const handleEducation = () => {
//     if (!education) {
//       setEducation(!education);
//     }
//     setExperience(false);
//     setSkills(false);
//   };
//   const handleSkills = () => {
//     if (!skills) {
//       setSkills(!skills);
//     }
//     setExperience(false);
//     setEducation(false);
//   };
//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1, transition: { duration: 0.8 } }}
//       className={theme ? "dark" : " light"}
//     >
//       <div className=" dark:bg-neutral-900   lg:gap-12 md:px-10 container mx-auto lg:px-32">
//         <div className="text-center pt-20 pb-10 ">
//           <p className="font-bold pb-4  text-4xl md:text-4xl lg:text-5xl dark:text-white tracking-wide pt-20">
//             Education
//           </p>
//         </div>

//         <DarkMode handleDarkMode={handleDarkMode} theme={theme} />
//       </div>
//     </motion.div>
//   );
// };

// export default Resume;

import { useState } from "react";
import { motion } from "framer-motion";
import DarkMode from "./DarkMode";

const Resume = ({ handleDarkMode, theme }) => {
  const [activeSection, setActiveSection] = useState("education"); // we'll focus on education for now

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className={`min-h-screen ${theme ? "dark bg-neutral-900 text-white" : "bg-white text-gray-900"}`}
    >
      <div className="container mx-auto px-6 md:px-10 lg:px-32 py-16 lg:py-24">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Education
          </h1>
        </div>

        {/* Dark Mode Toggle - positioned top-right */}
        <div className="absolute top-6 right-6 md:right-12">
          <DarkMode handleDarkMode={handleDarkMode} theme={theme} />
        </div>

        {/* Education Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 h-full w-0.5 bg-gray-300 dark:bg-gray-700 transform -translate-x-1/2 md:translate-x-0 md:left-1/2"></div>

          {/* Education Entries */}
          <div className="space-y-16">
            {/* Most recent first */}
            <div className="relative flex flex-col md:flex-row md:items-start md:justify-between md:gap-12">
              {/* Left side (date) - hidden on mobile */}
              <div className="hidden md:block w-1/2 text-right pr-8">
                <span className="inline-block px-4 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-full">
                  2026 - Present
                </span>
              </div>

              {/* Dot + Card */}
              <div className="flex md:w-1/2 items-start">
                {/* Dot */}
                <div className="relative z-10 w-8 h-8 rounded-full bg-blue-600 flex-shrink-0 mt-1.5"></div>

                {/* Content */}
                <div className="ml-6 md:ml-10 bg-white dark:bg-neutral-800 p-6 md:p-8 rounded-xl shadow-lg border border-gray-200 dark:border-neutral-700 flex-1">
                  <h3 className="text-xl md:text-2xl font-bold mb-1">
                    Sankara College Of Science And Commerce
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 font-medium mb-3">
                    Bachelor of Science in Information Technology
                    <br />
                    (Bharathiar University)
                  </p>
                  <div className="flex items-center gap-1.5 text-gray-600 dark:text-gray-400 mb-3">
                    <span>📍</span>
                    <span>Coimbatore, Tamil Nadu</span>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    Currently in 1st Year. Focusing on foundational computer
                    science principles, programming paradigms, and information
                    systems.
                  </p>
                  {/* Mobile date badge */}
                  <div className="mt-4 md:hidden">
                    <span className="inline-block px-4 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-full">
                      2026 - Present
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Second education */}
            <div className="relative flex flex-col md:flex-row md:items-start md:justify-between md:gap-12">
              {/* Left side (date) */}
              <div className="hidden md:block w-1/2 text-right pr-8">
                <span className="inline-block px-4 py-1.5 bg-gray-600 text-white text-sm font-medium rounded-full">
                  Completed 2025
                </span>
              </div>

              <div className="flex md:w-1/2 items-start">
                <div className="relative z-10 w-8 h-8 rounded-full bg-gray-600 flex-shrink-0 mt-1.5"></div>

                <div className="ml-6 md:ml-10 bg-white dark:bg-neutral-800 p-6 md:p-8 rounded-xl shadow-lg border border-gray-200 dark:border-neutral-700 flex-1">
                  <h3 className="text-xl md:text-2xl font-bold mb-1">
                    Suburban Higher Secondary School
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 font-medium mb-3">
                    Higher Secondary Education
                  </p>
                  <div className="flex items-center gap-1.5 text-gray-600 dark:text-gray-400 mb-3">
                    <span>📍</span>
                    <span>Ramanagar, Coimbatore</span>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    Strong academic background with a focus on Science and
                    Mathematics.
                  </p>
                  {/* Mobile badge */}
                  <div className="mt-4 md:hidden">
                    <span className="inline-block px-4 py-1.5 bg-gray-600 text-white text-sm font-medium rounded-full">
                      Completed 2025
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Resume;
