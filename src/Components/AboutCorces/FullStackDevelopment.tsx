import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../../Context/LanguageContext";
import Footer from "../Footer/Footer.tsx";

function FullStackDevelopment() {
  const languageContext = useLanguage();
  if (!languageContext) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  const { isSinhala } = languageContext;

  const courseData = {
    title: isSinhala
      ? "Full-Stack Developer Training"
      : "Full-Stack Developer Training",
    price: isSinhala ? "රු 40,000/-" : "40,000 LKR",
    monthly: isSinhala ? "මාසිකව රු 5,000" : "5,000 LKR/month",
    duration: isSinhala ? "මාස 6" : "6 Months",
    schedule: isSinhala
      ? "සතියට පැය 6ක්, සෑම සෙනසුරාදා දිනකම"
      : "6 hours weekly, Every Saturday",
    image:
      "https://res.cloudinary.com/dx7waof09/image/upload/v1754545066/yvfrnvvb0g2nurdxqpyf.png",
    description: isSinhala
      ? "Full-Stack Developer කෙනෙකු වශයෙන් මෘදුකාංග ක්ෂේත්‍රයට පිවිසීමට සිහින දකින ඔබට මෙම පාඨමාලාව අප විසින් නිර්මාණය කර ඇත. නූතණ ලෝකයේ ඉහල ඉල්ලුමක් පවතින හා full-stack Developer කෙනෙකුට ඉක්මණින් ක්ෂේත්‍ර‍යේ ප්‍රවීණයකු වීමට අවශය programming languages, tools හා අනෙකුත් අත්‍යාවශය දෑ මෙම පාඨමාලාව මගින් ඔබට හැදැරිය හැක.\n\n" +
        "✅ සම්පුර්ණ පාඨමාලා ගාස්තුව රු 40,000/- කි. (කිසිදු අමතර අයකිරීමක් නොමැත.)\n" +
        "✅ පාඨමාලා ගාස්තුව එකවර ගෙවනු ලබන්නේ නම් ඔබට රු 2,500/- ක වට්ටම්ක් හිමිවනු ඇත. එවිට සම්පුර්ණ පාඨමාලා ගාසිතුව රු 37,500/- පමණක් වේ.\n" +
        "✅ මාසික වාරික වශයෙන් ගෙවීම් කිරීමටද පහසුකම පවතින අතර එවිට මසකට රු 5,000/- බැගින් ගෙවිම් සිදුකල හැක."
      : "This Full-Stack Developer course is designed for those dreaming to enter the software industry. Learn all the essential programming languages, tools, and skills needed to quickly become an expert in this high-demand field.\n\n" +
        "✅ Full course fee: LKR 40,000/- (No hidden charges)\n" +
        "✅ Get LKR 2,500 discount for one-time payments (Total: LKR 37,500/-)\n" +
        "✅ Monthly installment option available (5,000 LKR x 8 months)",
    fullDescription: isSinhala
      ? [
          "මෙම පාඨමාලාව තුලින් ඔබට ප්‍රායෝගික ව්‍යාපෘතීන් 20කට අධික ප්‍රමාණයක් තනි තනිවම හා කණ්ඩායම් වශයෙන් සිදුකිරීමට අවස්තාව ලබාදේ.",
          "අපගේ වෘත්තීය ප්‍රවීණ දේශකයන්ගේ සහය ඇතිව ගැටලු විසඳා ගැනීමට හැකියාව ලබා ගත හැක.",
          "පවත්වනු ලබන තරග (programming competitions) වලට සහභාගී වී ත්‍යාග ලබා ගත හැක.",
          "පාඨමාලාව අතරතුර වැටුප් සහිතව ව්‍යාපෘති වලට සහභාගී විය හැක.",
          "පාඨමාලාවෙන් පසුවද වෘත්තීමය සහය ලබා ගත හැක.",
        ]
      : [
          "Complete 20+ practical projects individually and in teams",
          "Get expert support from professional instructors",
          "Participate in programming competitions with valuable prizes",
          "Opportunity to work on paid projects during the course",
          "Continued professional support after course completion",
        ],
    bonuses: isSinhala
      ? [
          {
            title: "Linkedin Account",
            description:
              "සිසුන්ට පාඨමාලාවෙන් පසු පහසුවෙන් රැකියා වෙළදපොලට ඇතුලු වීම සදහා Linkedin Account එකක් නිවැරදිව සාදා එය පවත්වාගෙන යන ආකාර පිළිබදව මෙම පාඨමාලාවෙන් නොමිලේ කියා දෙනු ලබේ.",
          },
          {
            title: "Free CV",
            description:
              "වෘත්තීයමය මට්ටමට ගැලපෙන පරිදි CV එකක් නිවැරදිව සාදන ආකාරය පිළිබදව හා එය අයදුම් කරන විට සැලකිලිමත් විය යුතු කරුණු පිළිබදව සිසුන්ට අප විසින් මෙම පාඨමාලාව මගින් නොමිලේ කියා දෙනු ලැබේ.",
          },
          {
            title: "Upwork & Fiverr",
            description:
              "Upwork හා Fiverr මගින් සාර්ථකව ව්‍යාපෘති ලබා ගෙන එම ව්‍යාපෘති මගින් මුදල් ඉපැයීමට හැකි ආකාරයන් මෙම පාඨමාලාව මගින් සිසුන්ට නොමිලේ අප විසින් කියා දෙනු ලැබේ.",
          },
          {
            title: "Interview Preparation",
            description:
              "සම්මුඛ පරීක්ෂණයකට සාර්ථකව මුහුණදීම හා සම්මුඛ පරීක්ෂණ වලදී අසන ප්‍රශ්ණ පිළිබදව සිසුන් පෙර සුදානමක් කිරීම අප වීසින් සිදුකරනු ලබයි.",
          },
        ]
      : [
          {
            title: "Linkedin Profile",
            description:
              "Learn how to create and maintain a professional LinkedIn profile to enter the job market after the course.",
          },
          {
            title: "Free CV",
            description:
              "We'll teach you how to create a professional CV and important considerations when applying for jobs.",
          },
          {
            title: "Upwork & Fiverr",
            description:
              "Learn how to successfully get projects and earn money through Upwork and Fiverr platforms.",
          },
          {
            title: "Interview Preparation",
            description:
              "We prepare students to successfully face interviews and answer common interview questions.",
          },
        ],
    syllabus: [
      {
        title: "Learn HTML",
        items: [
          "Introduction to HTML",
          "HTML Elements and Attributes",
          "HTML Forms and Input Elements",
          "Semantic HTML5",
        ],
      },
      {
        title: "Learn CSS",
        items: [
          "Introduction to CSS",
          "CSS Selectors and Box Model",
          "CSS Flexbox and Grid",
          "CSS Transitions and Animations",
        ],
      },
      {
        title: "Learn Bootstrap (CSS Framework)",
        items: [
          "Introduction to Bootstrap",
          "Bootstrap Grid System",
          "Bootstrap Components (Navbar, Cards, etc.)",
          "Customizing Bootstrap Themes",
        ],
      },
      {
        title: "Learn Tailwind (CSS Framework)",
        items: [
          "Introduction to Tailwind CSS",
          "Utility-First CSS and Classes",
          "Customizing Designs in Tailwind",
          "Responsive Design with Tailwind",
        ],
      },
      {
        title: "Learn JavaScript Basics",
        items: [
          "Overview of JavaScript",
          "Basic Syntax and Structure",
          "Control Flow",
        ],
      },
      {
        title: "JavaScript Functions and Scope",
        items: ["Functions", "Scope and Hoisting", "Closures"],
      },
      {
        title: "JavaScript Objects and Arrays",
        items: ["Objects", "Arrays", "Destructuring"],
      },
      {
        title: "Advanced JavaScript Concepts",
        items: ["ES6 Features", "Asynchronous JavaScript", "Error Handling"],
      },
      {
        title: "Working with the DOM",
        items: ["Document Object Model (DOM)", "Browser APIs"],
      },
      {
        title: "JavaScript Advanced Topics",
        items: [
          "Object-Oriented JavaScript",
          "Functional Programming in JavaScript",
          "Regular Expressions",
        ],
      },
      {
        title: "JavaScript Testing and Debugging",
        items: ["Debugging JavaScript", "Testing JavaScript"],
      },
      {
        title: "JavaScript Best Practices and Performance Optimization",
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
          "Setting up the Environment",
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
          "Working with TSConfig",
          "Linting with ESLint",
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
        title: "Learn Redux (State Management for React)",
        items: [
          "Introduction to Redux",
          "Actions, Reducers, and Store",
          "Connecting React with Redux",
          "Asynchronous Operations with Redux Thunk",
        ],
      },
      {
        title: "Learn React Native (Mobile Development with React)",
        items: [
          "Introduction to React Native",
          "Setting Up the Development Environment (CLI and Expo)",
          "Styling in React Native",
          "Navigation in React Native",
          "State Management (Redux, Context API)",
          "Working with APIs",
          "Platform-Specific Code (iOS vs. Android)",
          "Testing and Debugging React Native Apps",
          "Building and Releasing Your App",
        ],
      },
      {
        title: "PHP",
        items: [
          "Introduction to PHP",
          "PHP Syntax and Variables",
          "Control Structures in PHP",
          "Functions and Error Handling",
        ],
      },
      {
        title: "Object-Oriented Programming (OOP) with PHP",
        items: [
          "Principles of OOP (Encapsulation, Inheritance, Polymorphism)",
          "Classes and Objects in PHP",
          "Abstract Classes and Interfaces",
          "OOP Design Patterns",
        ],
      },
      {
        title: "Laravel (PHP Framework)",
        items: [
          "Introduction to Laravel",
          "Laravel Routing and Controllers",
          "Eloquent Models and Database Migration",
          "Laravel Blade Templating",
        ],
      },
      {
        title: "PHPUnit for Testing",
        items: [
          "Introduction to Unit Testing",
          "Writing and Running PHPUnit Tests",
          "Mocking and Test Doubles",
          "Testing Best Practices",
        ],
      },
      {
        title: "Laravel REST API Testing",
        items: [
          "Introduction to REST",
          "Writing Tests for REST APIs",
          "HTTP Assertions in Laravel",
          "Integration Tests with Laravel",
        ],
      },
      {
        title: "MySQL (Database Management)",
        items: [
          "Introduction to Relational Databases",
          "Database Design and Normalization",
          "MySQL Queries and Joins",
          "Stored Procedures and Transactions",
        ],
      },
      {
        title: "REST API",
        items: [
          "Introduction to RESTful APIs",
          "HTTP Methods and Status Codes",
          "Authentication and Authorization",
          "REST API Best Practices",
        ],
      },
      {
        title: "Laravel Livewire",
        items: [
          "Introduction to Laravel Livewire",
          "Setting Up Livewire",
          "Understanding Livewire Components",
          "Livewire Properties and Methods",
          "Handling Forms with Livewire",
          "Livewire Events and Listeners",
          "Livewire and Blade Integration",
          "Testing Livewire Components",
          "Advanced Livewire Techniques",
          "Deploying Livewire Applications",
        ],
      },
      {
        title: "POSTMAN for API Testing",
        items: [
          "Getting Started with POSTMAN",
          "Creating and Running API Requests",
          "Testing and Automation in POSTMAN",
          "Advanced Features and Workflows",
        ],
      },
      {
        title: "Test-Driven Development",
        items: [
          "Introduction to Test-Driven Development",
          "The TDD Cycle",
          "Writing Your First Test",
          "Unit Testing Fundamentals",
          "Mocks and Stubs",
          "Refactoring Code",
          "Testing Best Practices",
          "Integration Testing",
          "TDD in Continuous Integration",
          "Advanced TDD Techniques",
        ],
      },
      {
        title: "Git and GitHub for Version Control",
        items: [
          "Understanding Version Control",
          "Introduction to Git",
          "Basic Git Commands",
          "Advanced Git Commands",
          "Branching and Merging Strategies",
          "Collaboration with GitHub",
          "Pull Requests and Code Reviews",
          "GitHub Actions and CI/CD",
          "Git Best Practices",
          "Git Workflows for Teams",
        ],
      },
    ],
    faqs: [
      {
        question: isSinhala
          ? "මෙම පාඨමාලාව හැදැරීමට අවශ්‍ය අවම සුදුසුකම් මොනවාද?"
          : "What are the minimum requirements for this course?",
        answer: isSinhala
          ? "පරිගණක භාවිතය පිළිබද මූලික දැනුමක් තිබීම මෙම පාඨමාලාව හැදැරීමට මුලීක සුදුසුකමක් වේ. අපගේ පාඨමාලාව මගින් සියලුම මූලික කරුණු මුලින්ම සාකාච්ජා කරන බැවින් ඕනෑම මට්ටමක සිටින සිසුන්ට මෙම පාඨමාලාව මගින් විශිෂ්ට පුහුණුවක් ලබා ගත හැක."
          : "Basic computer literacy is the fundamental requirement. Our course covers all basics first, so students at any level can get excellent training.",
      },
      {
        question: isSinhala
          ? "මෙම පාඨමාලාව හා සම්බන්ධවීමට වයස් සීමාවක් පවතිනවාද?"
          : "Is there an age limit to join this course?",
        answer: isSinhala
          ? "මෘදුකාංග ඉංජිනේරුකරණය පිළිබදව උනන්දුවක් දක්වන වයස අවුරුදු 15 සිට ඉහල ඕනෑම කෙනෙකුට මෙම පාඨමාලාව හා සම්බන්ධ විය හැක."
          : "Anyone aged 15+ with an interest in software engineering can join this course.",
      },
      {
        question: isSinhala
          ? "මෙම පාඨමාලාව කවුරුන් සඳහා නිර්මාණය කර ඇත්ද?"
          : "Who is this course designed for?",
        answer: isSinhala
          ? "✅ පාසල් සිසුන්ට\n✅ O/L හා A/L අවසන් කල සිසුන්ට\n✅ විශ්වවිද්‍යාලීය අධ්‍යාපනය හදාරන හෝ හදාරා අවසන් කර ඇති සිසුන්ට\n✅ මෘදුකාංග ඉංජිනේරු කේෂ්ත්‍රයේ දැනට රැකියාවක් කරන අයට\n✅ දැනට වෙනත් වෘත්තියක නියෑලී සිටින අයට"
          : "✅ School students\n✅ O/L and A/L graduates\n✅ University students/graduates\n✅ Those working in software engineering\n✅ Professionals from other fields",
      },
      {
        question: isSinhala
          ? "පාඨමාලාව හා සම්බන්ධවන්නේ කෙසේද?"
          : "How to register for the course?",
        answer: isSinhala
          ? "අපගේ වෙබ් අඩවියේ පාඨමාලා ලියාපදිංචි පිටුවට ගොස් ඔබගේ තොරතුරු ඇතුලත් කරන්න. එසේත් නැතිනම් අපගේ Whatsapp අංකයට 0763330844 ඔබගේ නම සහ අවශ්‍ය පාඨමාලාව සඳහන් කර පණිවිඩයක් යොමු කරන්න."
          : "Visit the course registration page on our website or WhatsApp us at 0763330844 with your name and course details.",
      },
    ],
    requirements: isSinhala
      ? "පරිගණක භාවිතය පිළිබද මූලික දැනුමක් තිබීම මෙම පාඨමාලාව හැදැරීමට මුලීක සුදුසුකමක් වේ. අපගේ පාඨමාලාව මගින් සියලුම මූලික කරුණු මුලින්ම සාකාච්ජා කරන බැවින් ඕනෑම මට්ටමක සිටින සිසුන්ට මෙම පාඨමාලාව මගින් විශිෂ්ට පුහුණුවක් ලබා ගත හැක."
      : "Basic computer literacy is the fundamental requirement for this course. Our course covers all basics first, so students at any level can get excellent training.",
    ageLimit: isSinhala
      ? "මෘදුකාංග ඉංජිනේරුකරණය පිළිබදව උනන්දුවක් දක්වන වයස අවුරුදු 15 සිට ඉහල ඕනෑම කෙනෙකුට මෙම පාඨමාලාව හා සම්බන්ධ වී තම ජීවිතය ජය ගැනීමට අවශ්‍ය මාර්ගය විවර කර ගත හැක."
      : "Anyone aged 15+ with an interest in software engineering can join this course to pave their way to success.",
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
          "✅ O/L and A/L graduates",
          "✅ University students or graduates",
          "✅ Currently working in software engineering field",
          "✅ Those engaged in other professions",
        ],
    registration: isSinhala
      ? "අපගේ වෙබ් අඩවියේ පවතින පාඨමාලා ලියාපදිංචි වීමේ පිටුවට ගොස් ඔබගේ තොරතුරු ඇතුලත් කර ඔබට අප ආයතනය තුලින් හැදැරීමට අවශ්‍ය පාඨමාලාවද තොරා අපගේ පාඨමාලාවන් හා පහසුවෙන් සම්බන්ධ විය හැක. තවද අපගේ Whatsapp අංකයට 0763330844 ඔබගේ නම හා ඔබ අප ආයතනයෙන් හැදැරීමට බලාපොරොත්තු වන පාඨමාලාව සදහන් කර පණිවිඩයක් තබන්න. එවිට අපගේ නියෝජිතයකු ඔබ හා සම්බන්ධ වනු ලැබේ."
      : "Visit the course registration page on our website and enter your details to easily connect with our courses. Alternatively, WhatsApp us at 0763330844 with your name and the course you're interested in, and our representative will contact you.",
  };

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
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
              <p className="text-lg text-[#B8C7E0] mb-6 whitespace-pre-line">
                {courseData.description}
              </p>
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
              <div
                className="bg-[#21314F] backdrop-blur-sm w-full mt-5 rounded-xl p-6 block mb-6"
                style={{ backgroundColor: "#21314F" }}
              >
                <div className="flex items-baseline gap-4">
                  <span className="text-3xl font-bold text-white">
                    {courseData.price}
                  </span>
                  <span className="text-[#B8C7E0]">
                    {courseData.monthly} ({courseData.duration})
                  </span>
                </div>
                <p className="text-[#B8C7E0] mt-2">{courseData.schedule}</p>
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
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-white mb-8">
              {isSinhala ? "අතිරේක ප්‍රතිලාභ" : "Bonus Benefits"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {courseData.bonuses.map((bonus, index) => (
                <div
                  key={index}
                  className="bg-[#21314E] rounded-xl p-6 hover:shadow-lg transition-shadow hover:transform hover:-translate-y-1"
                >
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {bonus.title}
                  </h3>
                  <p className="text-[#B8C7E0]">{bonus.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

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
            className="bg-[#21314E] rounded-xl p-8 mb-8"
          >
            <h2 className="text-2xl font-bold text-white mb-4">
              {isSinhala ? "අවශ්‍ය සුදුසුකම්" : "Requirements"}
            </h2>
            <p className="text-[#B8C7E0]">{courseData.requirements}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#21314E] rounded-xl p-8 mb-8"
          >
            <h2 className="text-2xl font-bold text-white mb-4">
              {isSinhala ? "වයස් සීමාව" : "Age Limit"}
            </h2>
            <p className="text-[#B8C7E0]">{courseData.ageLimit}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#21314E] rounded-xl p-8 mb-8"
          >
            <h2 className="text-2xl font-bold text-white mb-4">
              {isSinhala
                ? "පාඨමාලාව කවුරුන් සඳහාද?"
                : "Who is this course for?"}
            </h2>
            <ul className="space-y-2 text-[#B8C7E0]">
              {courseData.targetAudience.map((item, index) => (
                <li key={index}>{item}</li>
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
            <h2 className="text-2xl font-bold text-white mb-4">
              {isSinhala ? "ලියාපදිංචි වීම" : "Registration"}
            </h2>
            <p className="text-[#B8C7E0]">{courseData.registration}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-white mb-8">
              {isSinhala ? "පොදු ප්‍රශ්න" : "FAQs"}
            </h2>
            <div className="space-y-4">
              {courseData.faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-[#21314E] rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => toggleAccordion(index + 100)}
                    className="w-full flex justify-between items-center p-6 text-left hover:bg-[#253859] transition-colors"
                  >
                    <h3 className="text-lg font-medium text-white">
                      {faq.question}
                    </h3>
                    <svg
                      className={`w-6 h-6 text-[#B8C7E0] transform transition-transform ${
                        activeIndex === index + 100 ? "rotate-180" : ""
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
                  {activeIndex === index + 100 && (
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
      <Footer/>
    </>
  );
}

export default FullStackDevelopment;
