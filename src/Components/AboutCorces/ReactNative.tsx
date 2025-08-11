import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../../Context/LanguageContext";
import Footer from "../Footer/Footer.tsx";

function ReactNative() {
  const languageContext = useLanguage();
  if (!languageContext) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  const { isSinhala } = languageContext;

  const courseData = {
    title: isSinhala
      ? "React Developer Training Course"
      : "React Developer Training Course",
    price: "රු 12,000/-",
    monthly: isSinhala ? "මාසිකව රු 3,000" : "3,000 LKR/month",
    duration: isSinhala ? "මාස 4" : "4 Months",
    schedule: isSinhala
      ? "සතියට පැය 4ක්, සෑම සෙනසුරාදා දිනකම"
      : "4 hours weekly, Every Saturday",
    image:
      "https://res.cloudinary.com/dx7waof09/image/upload/v1754539359/b8i17mxblciwmqnsdygp.jpg",
    description: isSinhala
      ? "Mobile App Developer කෙනෙකු වශයෙන් මෘදුකාංග ක්ෂේත්‍රයට පිවිසීමට සිහින දකින ඔබට මෙම පාඨමාලාව අප විසින් නිර්මාණය කර ඇත. නූතණ ලෝකයේ ඉහල ඉල්ලුමක් පවතින හා Mobile App Developer කෙනෙකුට ඉක්මණින් ක්ෂේත්‍ර‍යේ ප්‍රවීණයකු වීමට අවශය programming languages, tools හා අනෙකුත් අත්‍යාවශය දෑ මෙම පාඨමාලාව මගින් ඔබට හැදැරිය හැක."
      : "This React Native course is designed for aspiring mobile app developers, teaching high-demand skills, modern tools, and languages to become proficient in mobile development.",
    fullDescription: isSinhala
      ? [
          "ෙම පාඨමාලාව තුලින් ඔබට ප්‍රායෝගික ව්‍යාපෘතීන් 20කට අධික ප්‍රමාණයක් තනි තනිවම හා කණ්ඩායම් වශයෙන් සිදුකිරීමට අවස්තාව ලබාදේ.",
          "ප්‍රායෝගික ව්‍යාපෘතීන් සිදුකරන විට ඔබට පැණ නගින ගැටලු අපගේ වෘත්තීය ප්‍රවීණ දේශකයන් සහයද ඇතුලුව විසදාගැනීමට හැකිවේ.",
          "තරග (programming competition) වලට සහභාගීවී වටිනා ත්‍යාග ලබාගත හැක.",
          "පාඨමාලාව අතරතුර අපගේ ව්‍යාපෘතින් වලට වැටුප් සහිතව සහභාගී වීමට අවස්ථාව හිමිවේ.",
          "පාඨමාලාවෙන් පසුවද ඔබට අවශය වෘත්තීමය සහය ලබාදීමට අප බැදී සිටින්නෙමු.",
        ]
      : [
          "Complete 20+ practical projects individually and in teams.",
          "Get expert support from our professional instructors to solve problems.",
          "Participate in programming competitions and win valuable prizes.",
          "Opportunity to work on paid projects during the course.",
          "Continued professional support after course completion.",
        ],
    features: [
      {
        title: isSinhala ? "Linkedin Account" : "Linkedin Account",
        icon: "🔗",
        description: isSinhala
          ? "සිසුන්ට නොමිලේ Linkedin Account එකක් නිවැරදිව සාදා එය පවත්වාගෙන යන ආකාර පිළිබදව මෙම පාඨමාලාවෙන් කියා දෙනු ලබේ."
          : "Free guidance on creating and maintaining a professional LinkedIn profile.",
      },
      {
        title: isSinhala ? "Free CV" : "Free CV",
        icon: "📄",
        description: isSinhala
          ? "වෘත්තීයමය මට්ටමට ගැලපෙන පරිදි CV එකක් නිවැරදිව සාදන ආකාරය පිළිබදව නොමිලේ කියා දෙනු ලැබේ."
          : "Free CV preparation guidance to professional standards.",
      },
      {
        title: isSinhala ? "Upwork & Fiverr" : "Upwork & Fiverr",
        icon: "💼",
        description: isSinhala
          ? "Upwork හා Fiverr මගින් සාර්ථකව ව්‍යාපෘති ලබා ගෙන එම ව්‍යාපෘති මගින් මුදල් ඉපැයීමට හැකි ආකාරයන් නොමිලේ ඉගැන්වේ."
          : "Learn how to successfully get projects and earn money through Upwork and Fiverr.",
      },
      {
        title: isSinhala ? "Interview Preparation" : "Interview Preparation",
        icon: "💬",
        description: isSinhala
          ? "සම්මුඛ පරීක්ෂණයකට සාර්ථකව මුහුණදීම සඳහා පුහුණුව සහ සුදානම් කිරීම."
          : "Interview coaching and preparation to successfully face job interviews.",
      },
    ],
    faqs: [
      {
        question: isSinhala
          ? "මෙම පාඨමාලාව හැදැරීමට අවශය අවම සුදුසුකම් මොනවාද?"
          : "What are the minimum requirements for this course?",
        answer: isSinhala
          ? "පරිගණක භාවිතය පිළිබද මූලික දැනුමක් තිබීම මෙම පාඨමාලාව හැදැරීමට මුලීක සුදුසුකමක් වේ. අපගේ පාඨමාලාව මගින් සියලුම මූලික කරුණු මුලින්ම සාකාච්ජා කරන බැවින් ඕනෑම මට්ටමක සිටින සිසුන්ට මෙම පාඨමාලාව මගින් විශිෂ්ට පුහුණුවක් ලබා ගත හැක. එමෙන්ම දැනට මෘදුකාංග ක්ෂේත්‍රයේ සිටින ඔබටද මෙම පාඨමාලාව මගින් ප්‍රවීණයකු වීමට අවස්ථාවක් උදා කරගත හැක."
          : "Basic computer literacy is the fundamental requirement for this course. Our course covers all fundamentals from scratch, so students at any level can get excellent training. Even if you're already in the software field, this course provides an opportunity to become an expert.",
      },
      {
        question: isSinhala
          ? "මෙම පාඨමාලාව හා සම්බන්ධවීමට වයස් සීමාවක් පවතිනවද?"
          : "Is there an age limit to join this course?",
        answer: isSinhala
          ? "මෘදුකාංග ඉංජිනේරුකරණය පිළිබදව උනන්දුවක් දක්වන වයස අවුරුදු 15 සිට ඉහල ඕනෑම කෙනෙකුට මෙම පාඨමාලාව හා සම්බන්ධ වී තම ජීවිතය ජය ගැනීමට අවශ්‍ය මාර්ගය විවර කර ගත හැක."
          : "Anyone above 15 years of age who is interested in software engineering can join this course and open the path to success in their life.",
      },
      {
        question: isSinhala
          ? "මෙම පාඨමාලාව කවුරුන් සඳහා නිර්මාණය කර ඇත්ද?"
          : "Who is this course designed for?",
        answer: isSinhala
          ? "✅ පාසල් සිසුන්ට\n✅ O/L හා A/L අවසන් කල සිසුන්ට\n✅ විශ්වවිද්‍යාලීය අධ්‍යාපනය හදාරන හෝ හදාරා අවසන් කර ඇති සිසුන්ට\n✅ මෘදුකාංග ඉංජිනේරු කේෂ්ත්‍රයේ දැනට රැකියාවක් කරන අයට\n✅ දැනට වෙනත් වෘත්තියක නියෑලී සිටින අයට"
          : "✅ School students\n✅ Students who completed O/L or A/L\n✅ University students or graduates\n✅ Currently working in software engineering field\n✅ Professionals from other fields",
      },
      {
        question: isSinhala
          ? "පාඨමාලාව හා සම්බන්ධවන්නේ කෙසේද?"
          : "How to join the course?",
        answer: isSinhala
          ? "අපගේ වෙබ් අඩවියේ පවතින පාඨමාලා ලියාපදිංචි වීමේ පිටුවට ගොස් ඔබගේ තොරතුරු ඇතුලත් කර ඔබට අප ආයතනය තුලින් හැදැරීමට අවශ්‍ය පාඨමාලාවද තොරා අපගේ පාඨමාලාවන් හා පහසුවෙන් සම්බන්ධ විය හැක. තවද අපගේ Whatsapp අංකයට 0763330844 ඔබගේ නම හා ඔබ අප ආයතනයෙන් හැදැරීමට බලාපොරොත්තු වන පාඨමාලාව සදහන් කර පණිවිඩයක් තබන්න. එවිට අපගේ නියෝජිතයකු ඔබ හා සම්බන්ධ වනු ලැබේ."
          : "Visit our website's course registration page and enter your details to easily connect with our courses. Alternatively, WhatsApp us at 0763330844 with your name and the course you're interested in, and our representative will contact you.",
      },
      {
        question: isSinhala
          ? "පාඨමාලාව අවසන් වූ පසු සහතිකයක් ලබා දෙනවාද?"
          : "Will I receive a certificate after completing the course?",
        answer: isSinhala
          ? "ඔව්, පාඨමාලාව සාර්ථකව අවසන් කරන සියලුම සිසුන්ට අපගේ ආයතනයේ නිල සහතික පත්‍රයක් ලබා දෙනු ලැබේ. මෙම සහතිකය කර්මාන්තයේ පිළිගත්තක් වන අතර ඔබගේ රැකියා අවස්ථා වැඩිදියුණු කිරීමට උපකාරී වේ."
          : "Yes, all students who successfully complete the course will receive an official certificate from our institution. This certificate is industry-recognized and will help enhance your career opportunities.",
      },
      {
        question: isSinhala
          ? "පාඨමාලාවේ අන්තර්ගතය යාවත්කාලීන කරනවාද?"
          : "Is the course content updated regularly?",
        answer: isSinhala
          ? "ඔව්, අපගේ පාඨමාලා අන්තර්ගතය නවතම තාක්ෂණික ප්‍රගතීන් සහ කර්මාන්ත අවශ්‍යතාවලට අනුව නිතිපතා යාවත්කාලීන කරනු ලැබේ. මෙමගින් ඔබ සෑම විටම නවතම කුසලතා සහ දැනුම ලබා ගැනීම සහතික කරයි."
          : "Yes, our course content is regularly updated according to the latest technological advancements and industry requirements. This ensures you always acquire the most current skills and knowledge.",
      },
    ],
    syllabus: [
      {
        title: "Learn JavaScript Basics",
        items: [
          "Overview of JavaScript",
          "Basic Syntax and Structure",
          "Control Flow",
        ],
      },
      {
        title: "Learn PHP",
        items: [
          "Introduction to PHP and Syntax",
          "Working with Variables and Data Types",
          "Control Structures and Functions",
          "Working with Forms and File Handling",
        ],
      },
      {
        title: "Learn Laravel",
        items: [
          "Laravel Installation and Setup",
          "Routing, Controllers, and Views",
          "Eloquent ORM and Database Migrations",
          "Authentication, Middleware, and Blade Templates",
        ],
      },
      {
        title: "Laravel Testing with TDD",
        items: [
          "Introduction to PHPUnit and TDD",
          "Writing Unit Tests in Laravel",
          "Feature Testing with HTTP Tests",
          "Mocking, Factories, and Continuous Integration",
        ],
      },
      {
        title: "Javascript Functions and Scope",
        items: ["Functions", "Scope and Hoisting", "Closures"],
      },
      {
        title: "Javascript Objects and Arrays",
        items: ["Objects", "Arrays", "Destructuring"],
      },
      {
        title: "Advanced JavaScript Concepts",
        items: ["ES6+ Features", "Asynchronous JavaScript", "Error Handling"],
      },
      {
        title: "Working with the DOM",
        items: ["Document Object Model (DOM)", "Browser APIs"],
      },
      {
        title: "Javascript Advanced Topics",
        items: [
          "Object-Oriented JavaScript",
          "Functional Programming in JavaScript",
          "Regular Expressions",
        ],
      },
      {
        title: "Javascript Testing and Debugging",
        items: ["Debugging JavaScript", "Testing JavaScript"],
      },
      {
        title: "Javascript Best Practices and Performance Optimization",
        items: [
          "Code Quality",
          "Performance Optimization",
          "Security Best Practices",
        ],
      },
      {
        title: "Capstone Project",
        items: [
          "Project Planning",
          "Project Development",
          "Project Presentation",
        ],
      },
      {
        title: "Learn TypeScript Basics",
        items: [
          "Introduction to TypeScript",
          "Setting Up the Environment",
          "Basic Types",
          "Type Inference",
        ],
      },
      {
        title: "Advanced Types",
        items: [
          "Union and Intersection Types",
          "Type Aliases",
          "Enums",
          "Generics",
        ],
      },
      {
        title: "Interfaces and Classes",
        items: [
          "Interfaces",
          "Classes",
          "Access Modifiers",
          "Inheritance and Polymorphism",
        ],
      },
      {
        title: "Functions in TypeScript",
        items: [
          "Function Types",
          "Optional and Default Parameters",
          "Rest Parameters",
          "Function Overloads",
        ],
      },
      {
        title: "Advanced TypeScript Concepts",
        items: [
          "Namespaces and Modules",
          "Decorators",
          "Mixins",
          "Declaration Merging",
        ],
      },
      {
        title: "TypeScript Tooling",
        items: [
          "TypeScript Compiler",
          "tsconfig.json",
          "Linting with TSLint/ESLint",
          "TypeScript with Webpack",
        ],
      },
      {
        title: "Testing TypeScript",
        items: [
          "Unit Testing with Jest",
          "Integration Testing",
          "Type Testing",
        ],
      },
      {
        title: "Best Practices",
        items: [
          "Code Quality and Maintainability",
          "Type Safety and Strictness",
          "Effective Use of Generics",
        ],
      },
      {
        title: "Learn React (JavaScript Library)",
        items: [
          "Introduction to React",
          "Components and Props",
          "State and Lifecycle",
          "React Router for Navigation",
        ],
      },
      {
        title: "React Native Development",
        items: [
          "Introduction to React Native",
          "Setting Up Development Environment",
          "Core Components and APIs",
          "Navigation and Routing",
          "Styling and Layout",
          "Handling User Input",
          "Device APIs Integration",
        ],
      },
      {
        title: "State Management",
        items: [
          "Introduction to Redux",
          "Actions, Reducers, and Store",
          "Connecting React with Redux",
          "Redux Middleware (Thunk/Saga)",
          "Context API vs Redux",
          "State Management Best Practices",
        ],
      },
      {
        title: "Backend Integration",
        items: [
          "REST API Concepts",
          "Fetching Data with Axios",
          "Authentication Strategies",
          "WebSockets and Real-time Data",
          "Offline First Approach",
          "Data Caching Strategies",
        ],
      },
      {
        title: "Testing and Debugging",
        items: [
          "Jest Testing Framework",
          "React Testing Library",
          "Debugging Techniques",
          "Performance Optimization",
          "Error Handling",
          "Testing Best Practices",
        ],
      },
      {
        title: "TypeScript for React Native",
        items: [
          "TypeScript Basics",
          "Type Inference",
          "Interfaces and Types",
          "React with TypeScript",
          "Typing Hooks and Components",
          "Advanced Type Patterns",
        ],
      },
      {
        title: "Deployment and CI/CD",
        items: [
          "App Store Guidelines",
          "Google Play Store Guidelines",
          "Code Signing",
          "Continuous Integration",
          "Automated Testing Pipeline",
          "Monitoring and Analytics",
        ],
      },
      {
        title: "Advanced Topics",
        items: [
          "Animations in React Native",
          "Native Modules Integration",
          "Performance Optimization",
          "Security Best Practices",
          "Internationalization",
          "Accessibility",
        ],
      },
      {
        title: "Capstone Project",
        items: [
          "Project Planning and Requirements",
          "UI/UX Design Implementation",
          "Core Feature Development",
          "Testing and Quality Assurance",
          "Deployment Preparation",
          "Final Presentation",
        ],
      },
      {
        title: "Git and GitHub for Version Control",
        items: [
          "Understanding Version Control",
          "Introduction to Git",
          "Basic and Advanced Git Commands",
          "Collaboration with GitHub",
        ],
      },
    ],

    eligibility: isSinhala
      ? [
          "පරිගණක භාවිතය පිළිබද මූලික දැනුමක් තිබීම මෙම පාඨමාලාව හැදැරීමට මුලීක සුදුසුකමක් වේ.",
          "වයස අවුරුදු 15 සිට ඉහල ඕනෑම කෙනෙකුට මෙම පාඨමාලාව හා සම්බන්ධ විය හැක.",
        ]
      : [
          "Basic computer literacy is the fundamental requirement for this course.",
          "Anyone above 15 years of age can join this course.",
        ],
    targetAudience: isSinhala
      ? [
          "✅ පාසල් සිසුන්ට",
          "✅ O/L හා A/L අවසන් කල සිසුන්ට",
          "✅ විශ්වවිද්‍යාලීය අධ්‍යාපනය හදාරන හෝ හදාරා අවසන් කර ඇති සිසුන්ට",
          "✅ මෘදුකාංග ඉංජිනේරු කේෂ්ත්‍රයේ දැනට රැකියාවක් කරන අයට",
          "✅ දැනට වෙනත් වෘත්තියක නියෑලී සිටින අයට",
        ]
      : [
          "✅ School students",
          "✅ Students who completed O/L or A/L",
          "✅ University students or graduates",
          "✅ Currently working in software engineering field",
          "✅ Professionals from other fields",
        ],
    howToJoin: isSinhala
      ? "අපගේ වෙබ් අඩවියේ පවතින පාඨමාලා ලියාපදිංචි වීමේ පිටුවට ගොස් ඔබගේ තොරතුරු ඇතුලත් කරන්න. තවද අපගේ Whatsapp අංකයට 0763330844 ඔබගේ නම හා ඔබ අප ආයතනයෙන් හැදැරීමට බලාපොරොත්තු වන පාඨමාලාව සදහන් කර පණිවිඩයක් තබන්න."
      : "Visit our website's course registration page and enter your details. Alternatively, WhatsApp us at 0763330844 with your name and the course you're interested in.",
  };

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index: any) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <>
      <div className="bg-gradient-to-b from-[#253859] to-[#3A5881] py-16 px-4 sm:px-6 lg:px-8 min-h-screen">
        <div className="max-w-7xl mx-auto mt-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col lg:flex-row gap-12 items-center mb-16"
          >
            <div className="lg:w-1/2">
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                {courseData.title}
              </h1>
              <p className="text-lg text-[#B8C7E0] mb-6 text-justify">
                {courseData.description}
              </p>
              <div className="bg-[#21314E] backdrop-blur-sm w-full mt-5 rounded-xl p-6 inline-block mb-6">
                <div className="flex items-baseline gap-4">
                  <span className="text-3xl font-bold text-white">
                    {courseData.price}
                  </span>
                  <span className="text-[#B8C7E0]">
                    {courseData.monthly} ({courseData.duration})
                  </span>
                </div>
                <p className="text-[#B8C7E0] mt-2">
                  {isSinhala ? (
                    <>
                      ✅ සම්පුර්ණ පාඨමාලා ගාස්තුව රු 12,000/- කි. (කිසිදු අමතර
                      අයකිරීමක් නොමැත.)
                      <br />✅ මාසික වාරික වශයෙන් ගෙවීම් කිරීමටද පහසුකම පවතින
                      අතර එවිට මසකට රු 3,000/- බැගින් ගෙවිම් සිදුකල හැක.
                      (3,000/- X 4 Months = 12,000/-)
                    </>
                  ) : (
                    <>
                      ✅ Full course fee: 12,000 LKR (No additional charges)
                      <br />✅ Monthly installment option available (3,000 LKR x
                      4 months = 12,000 LKR)
                    </>
                  )}
                </p>
              </div>
            </div>
            <div className="lg:w-1/2">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={courseData.image}
                  alt={courseData.title}
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#21314E] rounded-xl p-8 mb-16"
          >
            <h2 className="text-2xl font-bold text-white mb-6">
              {isSinhala
                ? "පාඨමාලාව පිළිබඳ සවිස්තරාත්මක විස්තර"
                : "Course Details"}
            </h2>
            <ul className="space-y-4 text-[#B8C7E0]">
              {courseData.fullDescription.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-white mr-2">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          >
            {courseData.features.map((feature, index) => (
              <div
                key={index}
                className="bg-[#21314E] rounded-xl p-6 hover:shadow-lg transition-shadow hover:transform hover:-translate-y-1"
              >
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-[#B8C7E0]">{feature.description}</p>
              </div>
            ))}
          </motion.div>

          {/* Syllabus Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-white mb-8">
              {isSinhala ? "පාඨමාලා අන්තර්ගතය" : "Course Syllabus"}
            </h2>
            <div className="space-y-4">
              {courseData.syllabus.map((section, index) => (
                <div
                  key={index}
                  className="bg-[#21314E] rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="w-full flex justify-between items-center p-6 text-left hover:bg-[#253859] transition-colors"
                  >
                    <h3 className="text-xl font-semibold text-white">
                      {section.title}
                    </h3>
                    <svg
                      className={`w-6 h-6 text-[#B8C7E0] transform transition-transform ${
                        activeIndex === index ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  {activeIndex === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-6"
                    >
                      <ul className="space-y-2">
                        {section.items.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start text-[#B8C7E0]"
                          >
                            <svg
                              className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                            </svg>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#21314E] rounded-xl p-8 mb-16"
          >
            <h2 className="text-2xl font-bold text-white mb-6">
              {isSinhala ? "අවශ්‍ය සුදුසුකම්" : "Eligibility Requirements"}
            </h2>
            <ul className="space-y-4 text-[#B8C7E0]">
              {courseData.eligibility.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-white mr-2">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#21314E] rounded-xl p-8 mb-16"
          >
            <h2 className="text-2xl font-bold text-white mb-6">
              {isSinhala
                ? "පාඨමාලාව කවුරුන් සදහාද?"
                : "Who is this course for?"}
            </h2>
            <ul className="space-y-3 text-[#B8C7E0]">
              {courseData.targetAudience.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-white mr-2">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#21314E] rounded-xl p-8 mb-16"
          >
            <h2 className="text-2xl font-bold text-white mb-6">
              {isSinhala ? "පාඨමාලාව හා සම්බන්ධවන්නේ කෙසේද?" : "How to Join?"}
            </h2>
            <p className="text-[#B8C7E0]">{courseData.howToJoin}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-white mb-8">
              {isSinhala ? "පොදු ප්‍රශ්න" : "Frequently Asked Questions"}
            </h2>
            <div className="space-y-4">
              {courseData.faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-[#21314E] rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => toggleAccordion(index + 1000)}
                    className="w-full flex justify-between items-center p-6 text-left hover:bg-[#253859] transition-colors"
                  >
                    <h3 className="text-lg font-medium text-white">
                      {faq.question}
                    </h3>
                    <svg
                      className={`w-6 h-6 text-[#B8C7E0] transform transition-transform ${
                        activeIndex === index + 1000 ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  {activeIndex === index + 1000 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-6 text-[#B8C7E0] whitespace-pre-line"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-[#3A5881] to-[#253859] text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg hover:shadow-xl transition-all"
            >
              {isSinhala ? "දැන් ලියාපදිංචි වන්න" : "Enroll Now"}
            </motion.button>
          </motion.div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default ReactNative;
