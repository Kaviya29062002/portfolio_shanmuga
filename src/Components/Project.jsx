// // // import dataForProject from "../utils.js/ProjectImage";
// // // import { useState, useRef } from "react";
// // // import ProjectImageContent from "./ProjectImageContent";
// // // import DarkMode from "./DarkMode";
// // // import { motion } from "framer-motion";
// // // const Project = ({ handleDarkMode, theme }) => {
// // //   const [visible, setVisible] = useState(3);
// // //   const ref = useRef("show more");
// // //   const handleShowMore = () => {
// // //     if (ref.current.innerText !== "show more") {
// // //       setVisible(3);
// // //     } else {
// // //       setVisible((preValue) => preValue + 3);
// // //     }
// // //   };
// // //   return (
// // //     <motion.div
// // //       initial={{ opacity: 0 }}
// // //       animate={{ opacity: 1, transition: { duration: 0.8 } }}
// // //       className={theme ? "dark" : " light"}
// // //     >
// // //       <div className=" dark:bg-neutral-900  md:justify-center md:items-center  flex flex-col  gap-10 lg:gap-12 md:px-10 container mx-auto py-20 lg:px-20">
// // //         <div className="text-center pt-20  ">
// // //           <p className="font-bold text-4xl md:text-4xl lg:text-5xl  tracking-wide pb-4 dark:text-white ">
// // //             Skills
// // //           </p>
// // //           {/* <p className="font-medium text-lg md:text-xl lg:text-2xl md:pt-2 lg:pt-3 dark:text-white tracking-wide">
// // //             Check my work
// // //           </p> */}
// // //         </div>
// // //         {/* <div className="grid place-content-center gap-10 md:grid-cols-2 xl:grid-cols-3 xl:place-content-center">
// // //           {dataForProject.slice(0, visible).map((value, index) => {
// // //             return (
// // //               <div key={index}>
// // //                 <ProjectImageContent value={value} />
// // //               </div>
// // //             );
// // //           })}
// // //         </div> */}
// // //         {/* <div className="flex justify-center">
// // //           <button
// // //             onClick={handleShowMore}
// // //             ref={ref}
// // //             className=" bg-[#CE5A67] hover:bg-[#C73659] w-36 py-2 px-4 rounded-sm   text-lg font-medium text-center text-white"
// // //           >
// // //             {dataForProject.length === visible ||
// // //             dataForProject.length > visible
// // //               ? "show more"
// // //               : "show less"}
// // //           </button>
// // //         </div> */}
// // //         <DarkMode handleDarkMode={handleDarkMode} theme={theme} />
// // //       </div>
// // //     </motion.div>
// // //   );
// // // };

// // // export default Project;

// // import { motion } from "framer-motion";
// // import DarkMode from "./DarkMode";

// // const Project = ({ handleDarkMode, theme }) => {
// //   // Technical skills with icons matching your image style
// //   const technical = [
// //     { name: "Python", icon: "🐍" }, // or use </> if preferred
// //     { name: "C++ Programming", icon: "</>" },
// //     { name: "Java Development", icon: "☕" }, // coffee for Java
// //     { name: "Data Structures", icon: "🌳" }, // tree for structures
// //     { name: "Cyber Security", icon: "🔒" },
// //     { name: "Information Security", icon: "🛡️" },
// //   ];

// //   // Soft skills & interests
// //   const soft = [
// //     { name: "Communication", icon: "🗣️" },
// //     { name: "Team Collaboration", icon: "🤝" },
// //     { name: "Problem Solving", icon: "💡" },
// //     { name: "Volleyball Player", icon: "🏐" },
// //   ];

// //   return (
// //     <motion.div
// //       initial={{ opacity: 0, y: 20 }}
// //       animate={{ opacity: 1, y: 0 }}
// //       transition={{ duration: 0.8 }}
// //       className={`min-h-screen ${theme ? "dark bg-neutral-900 text-white" : "bg-white text-gray-900"}`}
// //     >
// //       <div className="container mx-auto px-6 md:px-10 lg:px-32 py-16 lg:py-24">
// //         {/* Header with em-dash style */}
// //         <div className="text-center mb-12">
// //           <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight inline-block relative">
// //             <span className="text-blue-600 dark:text-blue-400">—</span> Skills &
// //             Expertise
// //           </h1>
// //         </div>

// //         {/* Dark Mode Toggle - top right */}
// //         <div className="absolute top-6 right-6 md:right-12">
// //           <DarkMode handleDarkMode={handleDarkMode} theme={theme} />
// //         </div>

// //         {/* Two-column content */}
// //         <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 lg:gap-16">
// //           {/* Technical Stack */}
// //           <div className="space-y-6">
// //             <h2 className="text-2xl md:text-3xl font-bold text-center md:text-left tracking-wide">
// //               TECHNICAL STACK
// //             </h2>
// //             <div className="flex flex-wrap gap-3 justify-center md:justify-start">
// //               {technical.map((skill, i) => (
// //                 <div
// //                   key={i}
// //                   className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 rounded-full shadow-sm hover:shadow transition-all duration-200"
// //                 >
// //                   <span className="text-xl opacity-90">{skill.icon}</span>
// //                   <span className="font-medium text-gray-800 dark:text-gray-200">
// //                     {skill.name}
// //                   </span>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>

// //           {/* Soft Skills & Interests */}
// //           <div className="space-y-6">
// //             <h2 className="text-2xl md:text-3xl font-bold text-center md:text-left tracking-wide">
// //               SOFT SKILLS & INTERESTS
// //             </h2>
// //             <div className="flex flex-wrap gap-3 justify-center md:justify-start">
// //               {soft.map((skill, i) => (
// //                 <div
// //                   key={i}
// //                   className="flex items-center gap-2 px-4 py-2 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/50 rounded-full shadow-sm hover:shadow transition-all duration-200"
// //                 >
// //                   <span className="text-xl opacity-90">{skill.icon}</span>
// //                   <span className="font-medium text-blue-800 dark:text-blue-300">
// //                     {skill.name}
// //                   </span>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       </div>
// //     </motion.div>
// //   );
// // };

// // export default Project;

// import { motion } from "framer-motion";
// import DarkMode from "./DarkMode";

// const Project = ({ handleDarkMode, theme }) => {
//   const sports = [
//     {
//       icon: "🏆",
//       title: "Volleyball State Runner",
//       desc: "State Level Championship",
//     },
//     {
//       icon: "🏆",
//       title: "Volleyball Winner (District Level)",
//       desc: "Annual Sports Day - Sankara College (2025-26)",
//     },
//     {
//       icon: "🏅",
//       title: "Gymnastics State Level",
//       desc: "State Level Competition",
//     },
//   ];

//   const certifications = [
//     {
//       icon: "🏅",
//       title: "Python for Data Science",
//       desc: "Saylor Academy (Jan 2026)",
//     },
//     {
//       icon: "🏅",
//       title: "Data Structures & Algorithms in Python",
//       desc: "Simplilearn SkillUp (Feb 2026)",
//     },
//     {
//       icon: "🛡️",
//       title: "Cyber Threat Hunting",
//       desc: "Infosys Springboard (Nov 2025)",
//     },
//     {
//       icon: "🛡️",
//       title: "Fundamentals of Information Security",
//       desc: "Infosys Springboard (Nov 2025)",
//     },
//     {
//       icon: "🛡️",
//       title: "Introduction to Cyber Security",
//       desc: "Infosys Springboard (Nov 2025)",
//     },
//   ];

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.8 }}
//       className={`min-h-screen ${theme ? "dark bg-neutral-900 text-white" : "bg-white text-gray-900"}`}
//     >
//       <div className="container mx-auto px-6 md:px-10 lg:px-32 py-16 lg:py-24">
//         {/* Header */}
//         <div className="text-center mb-12">
//           <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight inline-block relative">
//             <span className="text-purple-600 dark:text-purple-400">—</span>{" "}
//             Certifications & Sports
//           </h1>
//         </div>

//         {/* Dark Mode Toggle */}
//         <div className="absolute top-6 right-6 md:right-12">
//           <DarkMode handleDarkMode={handleDarkMode} theme={theme} />
//         </div>

//         {/* Two-column layout */}
//         <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 lg:gap-16">
//           {/* Sports / Achievements */}
//           <div className="space-y-8">
//             <h2 className="text-2xl md:text-3xl font-bold text-center md:text-left tracking-wide text-purple-700 dark:text-purple-300">
//               SPORTS & ACHIEVEMENTS
//             </h2>
//             <div className="space-y-6">
//               {sports.map((item, i) => (
//                 <div
//                   key={i}
//                   className="flex items-start gap-4 p-5 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl shadow-sm hover:shadow-md transition-all"
//                 >
//                   <span className="text-3xl flex-shrink-0 text-purple-600 dark:text-purple-400">
//                     {item.icon}
//                   </span>
//                   <div>
//                     <h3 className="text-lg md:text-xl font-bold text-gray-800 dark:text-gray-200">
//                       {item.title}
//                     </h3>
//                     <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base mt-1">
//                       {item.desc}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Certifications */}
//           <div className="space-y-8">
//             <h2 className="text-2xl md:text-3xl font-bold text-center md:text-left tracking-wide text-purple-700 dark:text-purple-300">
//               CERTIFICATIONS
//             </h2>
//             <div className="space-y-6">
//               {certifications.map((item, i) => (
//                 <div
//                   key={i}
//                   className="flex items-start gap-4 p-5 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl shadow-sm hover:shadow-md transition-all"
//                 >
//                   <span className="text-3xl flex-shrink-0 text-purple-600 dark:text-purple-400">
//                     {item.icon}
//                   </span>
//                   <div>
//                     <h3 className="text-lg md:text-xl font-bold text-gray-800 dark:text-gray-200">
//                       {item.title}
//                     </h3>
//                     <p className="text-gray-600 dark:text-gray-400 text-sm md:text-base mt-1">
//                       {item.desc}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default Project;

import { motion } from "framer-motion";
import DarkMode from "./DarkMode";

const Project = ({ handleDarkMode, theme }) => {
  // ── Skills Data ────────────────────────────────────────────────
  const technical = [
    { name: "Python", icon: "</>" },
    { name: "C++ Programming", icon: "</>" },
    { name: "Java Development", icon: "⚙️" },
    { name: "Data Structures", icon: "⚡" },
    { name: "Cyber Security", icon: "🛡️" },
    { name: "Information Security", icon: "🔒" },
  ];

  const soft = [
    { name: "Communication", icon: "☐" },
    { name: "Team Collaboration", icon: "🤝" },
    { name: "Problem Solving", icon: "💡" },
    { name: "Volleyball Player", icon: "🏐" },
  ];

  // ── Achievements / Certifications Data ─────────────────────────
  const sports = [
    {
      icon: "🏆",
      title: "Volleyball State Runner",
      desc: "State Level Championship",
    },
    {
      icon: "🏆",
      title: "Volleyball Winner (District Level)",
      desc: "Annual Sports Day - Sankara College (2025-26)",
    },
    {
      icon: "🏅",
      title: "Gymnastics State Level",
      desc: "State Level Competition",
    },
  ];

  const certifications = [
    {
      icon: "🥇",
      title: "Python for Data Science",
      desc: "Saylor Academy (Jan 2026)",
    },
    {
      icon: "🥇",
      title: "Data Structures & Algorithms in Python",
      desc: "Simplilearn SkillUp (Feb 2026)",
    },
    {
      icon: "🛡️",
      title: "Cyber Threat Hunting",
      desc: "Infosys Springboard (Nov 2025)",
    },
    {
      icon: "🛡️",
      title: "Fundamentals of Information Security",
      desc: "Infosys Springboard (Nov 2025)",
    },
    {
      icon: "🛡️",
      title: "Introduction to Cyber Security",
      desc: "Infosys Springboard (Nov 2025)",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className={`min-h-screen ${theme ? "dark bg-neutral-950 text-white" : "bg-gray-50 text-gray-900"}`}
    >
      <div className="container mx-auto px-6 md:px-10 lg:px-32 py-16 lg:py-24">
        {/* Dark Mode Toggle */}
        <div className="absolute top-6 right-6 md:right-12 z-10">
          <DarkMode handleDarkMode={handleDarkMode} theme={theme} />
        </div>

        {/* ── Skills & Expertise Section ─────────────────────────────── */}
        <section className="mb-24 lg:mb-32">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold inline-flex items-center gap-3 md:gap-4">
              <span className="text-indigo-600 dark:text-indigo-500 text-6xl">
                —
              </span>
              Skills & Expertise
            </h1>
          </div>

          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 lg:gap-16">
            {/* Technical Stack */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold mb-6 text-gray-700 dark:text-gray-400 tracking-wider text-center md:text-left">
                TECHNICAL STACK
              </h2>
              <div className="flex flex-wrap gap-3 md:gap-4 justify-center md:justify-start">
                {technical.map((s, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 px-4 py-2 bg-gray-50 dark:bg-neutral-800 border border-gray-300 dark:border-neutral-700 rounded-md shadow-sm hover:shadow transition-shadow"
                  >
                    <span className="text-lg md:text-xl text-gray-700 dark:text-gray-300 font-mono">
                      {s.icon}
                    </span>
                    <span className="font-medium text-gray-800 dark:text-gray-200">
                      {s.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Soft Skills */}
            <div>
              <h2 className="text-xl md:text-2xl font-bold mb-6 text-gray-700 dark:text-gray-400 tracking-wider text-center md:text-left">
                SOFT SKILLS & INTERESTS
              </h2>
              <div className="flex flex-wrap gap-3 md:gap-4 justify-center md:justify-start">
                {soft.map((s, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 px-4 py-2 bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 rounded-md shadow-sm hover:shadow transition-shadow"
                  >
                    <span className="text-lg md:text-xl text-indigo-600 dark:text-indigo-400">
                      {s.icon}
                    </span>
                    <span className="font-medium text-indigo-800 dark:text-indigo-300">
                      {s.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Certifications & Sports Section ────────────────────────── */}
        <section>
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold inline-flex items-center gap-3 md:gap-4">
              <span className="text-purple-600 dark:text-purple-500 text-6xl">
                —
              </span>
              Certifications & Sports
            </h1>
          </div>

          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Sports & Achievements */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-purple-700 dark:text-purple-400 text-center md:text-left">
                SPORTS & ACHIEVEMENTS
              </h2>
              <div className="space-y-5">
                {sports.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-5 bg-neutral-800/90 dark:bg-neutral-800 border border-neutral-700 rounded-xl shadow-lg hover:shadow-xl transition-all"
                  >
                    <span className="text-4xl text-purple-400 flex-shrink-0">
                      {item.icon}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 text-sm mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-purple-700 dark:text-purple-400 text-center md:text-left">
                CERTIFICATIONS
              </h2>
              <div className="space-y-5">
                {certifications.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 p-5 bg-neutral-800/90 dark:bg-neutral-800 border border-neutral-700 rounded-xl shadow-lg hover:shadow-xl transition-all"
                  >
                    <span className="text-4xl text-purple-400 flex-shrink-0">
                      {item.icon}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="text-gray-400 text-sm mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </motion.div>
  );
};

export default Project;
