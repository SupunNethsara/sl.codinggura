import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../../Context/LanguageContext";
import Footer from "../Footer/Footer.tsx";

interface Feature {
  title: string;
  icon: string;
  description: string;
}

interface SyllabusSection {
  title: string;
  items: string[];
}

interface FAQ {
  question: string;
  answer: string;
}

interface CourseData {
  title: string;
  price: string;
  monthly: string;
  duration: string;
  schedule: string;
  image: string;
  description: string;
  fullDescription: string[];
  features: Feature[];
  syllabus: SyllabusSection[];
  faqs: FAQ[];
}

export function Laravel() {
  const languageContext = useLanguage();
  if (!languageContext) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  const { isSinhala } = languageContext;

  const courseData: CourseData = {
    title: isSinhala
      ? "Laravel Developer Training"
      : "Laravel Developer Training",
    price: "20,000 LKR",
    monthly: isSinhala ? "මාසිකව රු 5,000" : "5,000 LKR/month",
    duration: isSinhala ? "මාස 4" : "4 Months",
    schedule: isSinhala
      ? "සතියට පැය 4ක්, සෑම සෙනසුරාදා දිනකම"
      : "4 hours weekly, Every Saturday",
    image:
      "https://res.cloudinary.com/dx7waof09/image/upload/v1754545066/yvfrnvvb0g2nurdxqpyf.png",
    description: isSinhala
      ? "මෙම ලැරවල් (Laravel) පාඨමාලාව නවක සංවර්ධකයින් සඳහා සකස් කර ඇති අතර, ඉහළ ඉල්ලුමක් ඇති කුසලතා, නවීන උපකරණ සහ පරිගණක භාෂා ඉගැන්වේ. සිසුන්ට ප්‍රායෝගික අත්දැකීම් ලබා ගත හැක්කේ පුද්ගලිකව හා කණ්ඩායම් වශයෙන් ව්‍යාපෘති 20කට අධික සංඛ්‍යාවක්, තරඟ, පාඨමාලාව තුළම වැටුප් සහිත වැඩ අවස්ථා සහ පාඨමාලාව අවසන් වූ පසු ද වෘත්තීය සහය ලබා ගැනීමේ හැකියාව තුළිනි."
      : "This Laravel course is designed for aspiring developers, teaching high-demand skills, modern tools, and languages. Students gain hands-on experience through 20+ projects (individual/team), competitions, paid work opportunities during the course, and ongoing professional support after completion.",
    fullDescription: isSinhala
      ? [
          "මෙම පාඨමාලාව තුලින් ඔබට ප්‍රායෝගික ව්‍යාපෘතීන් 20කට අධික ප්‍රමාණයක් තනි තනිවම හා කණ්ඩායම් වශයෙන් සිදුකිරීමට අවස්තාව ලබාදේ.",
          "අපගේ වෘත්තීය ප්‍රවීණ දේශකයන්ගේ සහය ඇතිව ගැටලු විසඳා ගැනීමට හැකියාව ලබා ගත හැක.",
          "පවත්වනු ලබන තරග (programming competitions) වලට සහභාගී වී ත්‍යාග ලබා ගත හැක.",
          "පාඨමාලාව අතරතුර වැටුප් සහිතව ව්‍යාපෘති වලට සහභාගී විය හැක.",
          "පාඨමාලාවෙන් පසුවද වෘත්තීමය සහය ලබා ගත හැක.",
        ]
      : [
          "You'll complete 20+ practical projects individually and in teams.",
          "Get expert support from our professional instructors to solve problems.",
          "Participate in programming competitions and win valuable prizes.",
          "Opportunity to work on paid projects during the course.",
          "Continued professional support after course completion.",
        ],
    features: [
      {
        title: isSinhala ? "සහතිකපත්" : "Certification",
        icon: "📜",
        description: isSinhala
          ? "කර්මාන්තයේ පිළිගත් සහතිකපත"
          : "Industry-recognized certification",
      },
      {
        title: isSinhala ? "ප්‍රායෝගික වැඩ" : "Hands-on Projects",
        icon: "💻",
        description: isSinhala
          ? "20+ ප්‍රායෝගික ව්‍යාපෘති"
          : "20+ practical projects",
      },
      {
        title: isSinhala ? "තරගාවලි" : "Competitions",
        icon: "🏆",
        description: isSinhala
          ? "ක්‍රමලේඛණ තරග සහ ත්‍යාග"
          : "Programming competitions with prizes",
      },
      {
        title: isSinhala ? "වෘත්තීය සහය" : "Career Support",
        icon: "🤝",
        description: isSinhala
          ? "රැකියා සහය හා මාර්ගෝපදේශන"
          : "Job placement assistance",
      },
    ],
    syllabus: [
      {
        title: "PHP Fundamentals",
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
          "Principles of OOP: Encapsulation, Inheritance, Polymorphism",
          "Classes and Objects in PHP",
          "Abstract Classes and Interfaces",
          "OOP Design Patterns",
        ],
      },
      {
        title: "Laravel Framework",
        items: [
          "Introduction to Laravel",
          "Laravel Routing and Controllers",
          "Eloquent ORM and Database Migration",
          "Laravel Blade Templating",
        ],
      },
      {
        title: "Testing with PHPUnit",
        items: [
          "Introduction to Unit Testing",
          "Writing and Running PHPUnit Tests",
          "Mocking and Test Doubles",
          "PHPUnit Best Practices",
        ],
      },
      {
        title: "Testing with PEST",
        items: [
          "Introduction to PEST",
          "Writing Tests with PEST",
          "PEST Features and Extensions",
          "Integrating PEST with Laravel",
        ],
      },
      {
        title: "MySQL Database",
        items: [
          "Introduction to Relational Databases",
          "MySQL Queries and Data Manipulation",
          "Database Design and Normalization",
          "Transactions and Stored Procedures",
        ],
      },
      {
        title: "REST API Development",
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
        title: "API Testing with POSTMAN",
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
        title: "Version Control with Git & GitHub",
        items: [
          "Understanding Version Control",
          "Introduction to Git",
          "Basic and Advanced Git Commands",
          "Collaboration with GitHub",
        ],
      },
    ],
    faqs: [
      {
        question: isSinhala
          ? "පූර්ව අත්දැකීම් අවශ්‍යද?"
          : "Is prior experience required?",
        answer: isSinhala
          ? "නැත, මෙම පාඨමාලාව ආරම්භකයින් සඳහා විශේෂයෙන් සකසා ඇත. මූලික පරිගණක දැනුම පමණක් ප්‍රමාණවත්ය."
          : "No, this course is specifically designed for beginners. Basic computer literacy is sufficient.",
      },
      {
        question: isSinhala ? "කොපමණ කාලයක් ගතවේද?" : "How much time needed?",
        answer: isSinhala
          ? "සතියකට පැය 6-8 (පාඩම්, ප්‍රායෝගික කටයුතු සහ ගෙදර වැඩ සඳහා)"
          : "6-8 hours per week (for lessons, practical work, and assignments)",
      },
      {
        question: isSinhala
          ? "පාඨමාලාව අවසානයේ සහතිකයක් ලබා දෙනවාද?"
          : "Is a certificate provided after the course?",
        answer: isSinhala
          ? "ඔව්, සියලුම අභ්‍යාස සහ විභාග සාර්ථකව සම්පූර්ණ කරන සිසුන්ට සහතික පත්‍රයක් ලබා දේ."
          : "Yes, a certificate is awarded to students who successfully complete all exercises and exams.",
      },
      {
        question: isSinhala
          ? "ඔන්ලයින් හෝ පෞද්ගලික පන්තිද?"
          : "Online or in-person classes?",
        answer: isSinhala
          ? "ඔන්ලයින් (සජීවී) සහ පෞද්ගලික පන්ති යන ආකාර දෙකම ලබා ගත හැකිය."
          : "Both online (live) and in-person class options are available.",
      },
      {
        question: isSinhala
          ? "කුමන පරිගණක තාක්ෂණ භාෂණ ඉගැන්වෙනවාද?"
          : "Which programming languages are taught?",
        answer: isSinhala
          ? "Python, JavaScript, Java මූලික සහ HTML/CSS. විශේෂිත පාඨමාලා අනුව වෙනස් විය හැකිය."
          : "Python, JavaScript, Java basics, and HTML/CSS. May vary by specific course.",
      },
      {
        question: isSinhala
          ? "රැකියා සහාය සපයනවාද?"
          : "Do you provide career support?",
        answer: isSinhala
          ? "ඔව්, රෙසියුමේ සංශෝධන, රැකියා සුදානම් වැඩසටහන් සහ සම්මුඛ පරීක්ෂණ පුහුණුව ඇතුළත්ය."
          : "Yes, includes resume reviews, job readiness programs, and interview coaching.",
      },
      {
        question: isSinhala
          ? "ගෙවීම් ආකාර මොනවාද?"
          : "What payment methods are available?",
        answer: isSinhala
          ? "බැංකු මාර්ග, ගෙවීම් යන්ත්‍ර, ක්‍රෙඩිට් කාඩ්පත් සහ ගෙවීම් ගිවිසුම් (විකල්ප ලෙස)."
          : "Bank transfers, payment machines, credit cards, and installment plans (where available).",
      },
    ],
  };

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <>
      <div className="bg-gradient-to-b from-[#253859] to-[#3A5881] py-16 px-4 sm:px-6 lg:px-8 min-h-screen">
        <div className="max-w-7xl mx-auto mt-16">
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
                    {isSinhala
                      ? `(මාසික රු 5,000/- බැගින්)`
                      : `(${courseData.monthly})`}
                  </span>
                </div>
                <p className="text-[#B8C7E0] mt-2">
                  {isSinhala ? (
                    <>
                      ✅ සම්පුර්ණ පාඨමාලා ගාස්තුව රු 25,000/- කි. (කිසිදු අමතර
                      අයකිරීමක් නොමැත.)
                      <br />
                      ✅ පාඨමාලා ගාස්තුව එකවර ගෙවනු ලබන්නේ නම් ඔබට රු 2,000/- ක
                      වට්ටම්ක් හිමිවනු ඇත. එවිට සම්පුර්ණ පාඨමාලා ගාසිතුව රු
                      23,000/- පමණක් වේ.
                      <br />✅ මාසික වාරික වශයෙන් ගෙවීම් කිරීමටද පහසුකම පවතින
                      අතර එවිට මසකට රු 5,000/- බැගින් ගෙවිම් සිදුකල හැක.
                      (5,000/- X 5 Months = 25,000/-)
                    </>
                  ) : (
                    <>
                      ✅ Full course fee: 25,000 LKR (No additional charges)
                      <br />
                      ✅ Get a 2,000 LKR discount if you pay the full amount at
                      once (Total: 23,000 LKR)
                      <br />✅ Monthly installment option available (5,000 LKR x
                      5 months = 25,000 LKR)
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
              <div className="bg-[#21314E] backdrop-blur-sm w-full mt-5 rounded-xl p-6 inline-block mb-6">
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
            className="bg-[#21314E] rounded-xl p-8 mb-7"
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
                      className="px-6 pb-6 text-[#B8C7E0]"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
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
