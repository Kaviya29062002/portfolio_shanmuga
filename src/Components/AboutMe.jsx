// // import { ReactTyped } from "react-typed";
// // import { resume } from "../utils.js/image";
// // import { Link } from "react-router-dom";
// // const AboutMe = () => {
// //   return (
// //     <div className="flex flex-col justify-center gap-5 xl:ml-10">
// //       <h3 className="font-bold text-2xl lg:text-3xl dark:text-white  tracking-wider">
// //         I'm a Shanmugapriya v
// //         {/* <ReactTyped
// //           className="pl-2 dark:text-[#A91D3A] text-[#A91D3A]"
// //           strings={["Front-end Developer.", "React Js Developer."]}
// //           typeSpeed={80}
// //           backSpeed={50}
// //           loop
// //         /> */}
// //       </h3>
// //       <p className="text-justify md:w-[full] lg:w-[full] text-lg leading-7 dark:text-white tracking-wider">
// //         Dedicated B.sc IT student and Cybersecurity enthusiast currently
// //         pursuing a Bachelor's degree at Sankara College. As a State Runner in
// //         Volleyball and a State-level Gymnast, I bring a disciplined,
// //         team-oriented approach to my academic pursuits and competitive
// //         problem-solving. I am passionate about leveraging technology to build
// //         secure and efficient digital solutions.
// //       </p>
// //     </div>
// //   );
// // };

// // export default AboutMe;

// import { ReactTyped } from "react-typed";
// import { resume } from "../utils.js/image"; // keep if you're using it elsewhere
// import { Link } from "react-router-dom";

// const AboutMe = () => {
//   // Replace these with your actual details
//   const yourEmail = "yourname@example.com"; // ← CHANGE THIS
//   const yourLinkedIn = "https://www.linkedin.com/in/your-linkedin-username/"; // ← CHANGE THIS

//   return (
//     <div className="flex flex-col justify-center gap-8 xl:ml-10 px-4 md:px-0">
//       <h3 className="font-bold text-2xl lg:text-3xl dark:text-white tracking-wider">
//         I'm Shanmugapriya V
//         {/* Uncomment if you want the typing effect later
//         <ReactTyped
//           className="pl-2 dark:text-[#A91D3A] text-[#A91D3A]"
//           strings={["Front-end Developer.", "React Js Developer."]}
//           typeSpeed={80}
//           backSpeed={50}
//           loop
//         />
//         */}
//       </h3>

//       <p className="text-justify md:w-full lg:w-full text-lg leading-7 dark:text-white tracking-wider">
//         Dedicated B.Sc IT student and Cybersecurity enthusiast currently
//         pursuing a Bachelor's degree at Sankara College. As a State Runner in
//         Volleyball and a State-level Gymnast, I bring a disciplined,
//         team-oriented approach to my academic pursuits and competitive
//         problem-solving. I am passionate about leveraging technology to build
//         secure and efficient digital solutions.
//       </p>

//       {/* Call-to-Action Buttons - matching your screenshot style */}
//       <div className="flex flex-col sm:flex-row gap-4 mt-6">
//         {/* Email Button */}
//         <a
//           href={`mailto:${yourEmail}?subject=Let's%20Collaborate!&body=Hi%20Shanmugapriya,%0D%0A%0D%0AI%20came%20across%20your%20portfolio...`}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white dark:bg-neutral-800 text-gray-900 dark:text-white font-medium rounded-full border border-gray-300 dark:border-neutral-600 hover:bg-gray-100 dark:hover:bg-neutral-700 transition-colors shadow-sm hover:shadow"
//         >
//           <span className="text-xl">✉️</span>
//           Send an Email
//         </a>

//         {/* LinkedIn Button */}
//         <a
//           href={yourLinkedIn}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0A66C2] hover:bg-[#004182] text-white font-medium rounded-full transition-colors shadow-sm hover:shadow"
//         >
//           <span className="text-xl">in</span>
//           Connect on LinkedIn
//         </a>
//       </div>
//     </div>
//   );
// };

// export default AboutMe;

import { ReactTyped } from "react-typed";
// import { resume } from "../utils.js/image";  // uncomment if needed

const AboutMe = () => {
  // Your actual LinkedIn profile URL
  const linkedinUrl = "https://www.linkedin.com/in/shanmugapriya-v-4a78893a2/";

  // Optional: your email if you want the email button to work
  const yourEmail = "your.email@example.com"; // ← change this to your real email

  return (
    <div className="flex flex-col justify-center gap-8 xl:ml-10 px-4 md:px-0">
      <h3 className="font-bold text-2xl lg:text-3xl dark:text-white tracking-wider">
        I'm Shanmugapriya V{/* Uncomment if you want typing animation */}
        {/* <ReactTyped
          className="pl-2 dark:text-[#A91D3A] text-[#A91D3A]"
          strings={["Front-end Developer.", "React Js Developer."]}
          typeSpeed={80}
          backSpeed={50}
          loop
        /> */}
      </h3>

      <p className="text-justify md:w-full lg:w-full text-lg leading-7 dark:text-white tracking-wider">
        Dedicated B.Sc IT student and Cybersecurity enthusiast currently
        pursuing a Bachelor's degree at Sankara College. As a State Runner in
        Volleyball and a State-level Gymnast, I bring a disciplined,
        team-oriented approach to my academic pursuits and competitive
        problem-solving. I am passionate about leveraging technology to build
        secure and efficient digital solutions.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 mt-6">
        {/* Email Button */}
        <a
          href={`mailto:${yourEmail}?subject=Let's%20Collaborate!&body=Hi%20Shanmugapriya,%0D%0A%0D%0AI%20saw%20your%20portfolio%20and%20would%20love%20to%20discuss...`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white dark:bg-neutral-800 text-gray-900 dark:text-white font-medium rounded-full border border-gray-300 dark:border-neutral-600 hover:bg-gray-100 dark:hover:bg-neutral-700 transition-all shadow-sm hover:shadow"
        >
          <span className="text-xl">✉️</span>
          Send an Email
        </a>

        {/* LinkedIn Button - now points to your real profile */}
        <a
          href={linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0A66C2] hover:bg-[#004182] text-white font-medium rounded-full transition-all shadow-sm hover:shadow"
        >
          <span className="text-xl font-bold">in</span>
          Connect on LinkedIn
        </a>
      </div>
    </div>
  );
};

export default AboutMe;
