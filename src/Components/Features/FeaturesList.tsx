import { useState, useEffect } from 'react';
import { useLanguage } from "../../Context/LanguageContext.tsx";

type Shape = {
    id: number;
    top: number;
    left: number;
    size: number;
    duration: number;
    delay: number;
    shape: 'circle' | 'square';
};

type Benefit  = {
    title: string;
    content: string;
    icon: React.ReactNode;
};

const WhyChooseUs = () => {
    const [activeCard, setActiveCard] = useState<number | null>(null);
    const languageContext = useLanguage();

    if (!languageContext) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }

    const { isSinhala } = languageContext;

    const toggleCard = (index: number) => {
        setActiveCard(activeCard === index ? null : index);
    };

    const FloatingShapes = () => {
        const [positions, setPositions] = useState<Shape[]>([]);

        useEffect(() => {
            const shapes: Shape[] = [];
            for (let i = 0; i < 8; i++) {
                shapes.push({
                    id: i,
                    top: Math.random() * 100,
                    left: Math.random() * 100,
                    size: Math.random() * 20 + 10,
                    duration: Math.random() * 10 + 10,
                    delay: Math.random() * 5,
                    shape: Math.random() > 0.5 ? 'circle' : 'square'
                });
            }
            setPositions(shapes);
        }, []);

        return (
            <>
                {positions.map((shape: Shape) => (
                    <div
                        key={shape.id}
                        className={`absolute bg-gray-400 opacity-10 ${shape.shape === 'circle' ? 'rounded-full' : 'rounded-sm'}`}
                        style={{
                            top: `${shape.top}%`,
                            left: `${shape.left}%`,
                            width: `${shape.size}px`,
                            height: `${shape.size}px`,
                            animation: `float ${shape.duration}s ease-in-out ${shape.delay}s infinite alternate`
                        }}
                    />
                ))}
            </>
        );
    };

    const benefits: Benefit[] = [
        {
            title: isSinhala ? "සිසුන්ගේ වෘත්තීය සුදුසුකම් 100% සපුරාලීම" : "100% Career Qualification Achievement",
            content: isSinhala
                ? "අප විසින් පවත්වනු ලබන සියලුම පාඨමාලාවන් නිර්මාණය කර ඇත්තේ තොරතුරු තාක්ෂණික ක්ෂේත්‍රයේ දැඩි ඉල්ලුමක් පවතින පරිගණක භාෂා හා සාර්ථක මෘදුකාංග ඉංජිනේරුවකු වීමට අවශය සියලුම වෘත්තීය අවශ‍‍ය්‍යතාවයන් ආවරණය වන පරිදිනි."
                : "All our courses are designed to cover all professional requirements needed to become a successful software engineer in high-demand programming languages in the IT field.",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            )
        },
        {
            title: isSinhala ? "පාඨමාලා අවසානයේ සිසුන් හට පිළිගත් සහතික පතක් පිරිණැමීම" : "Recognized Certification Upon Completion",
            content: isSinhala
                ? "සියලූම පාඨමාලාවන අවසානයේ සිසුන් හට පිළිගත් සහතික පත්‍රයක් ලාබා දෙන අතර එම සහතික පත්‍රය සම්මුඛ පරීක්ෂණ වලදී වෘත්තීය සුදුසුකමක් ලෙස ඉදිරිපත් කලහැකිය."
                : "At the end of all courses, students receive an accepted certificate that can be presented as a professional qualification in interviews.",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
            )
        },
        {
            title: isSinhala ? "සෑම සිසුවකුගේම ප්‍රගතිය නීරීක්ෂණය" : "Monitoring Each Student's Progress",
            content: isSinhala
                ? "අප ආයතනයේ ඉගනුම් කළමණාකරණ පද්ධතිය (LMS) මගින් සෑම සිසුවකුගේම ප්‍රගතිය නීරීක්ෂණය කරනු ලබ අතර, එමගින් සෑම සිසුවකුම වෙන වෙනම අවධානයට යොමු වන අතර ඔබගේ දුර්වලතාවයන් හා හැකියාවන් පහසුවෙන් හදුනාගැනීමට දේශකයන්ට හැකි වේ."
                : "Our Learning Management System (LMS) monitors each student's progress, allowing instructors to easily identify your weaknesses and abilities while giving individual attention to each student.",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
            )
        },
        {
            title: isSinhala ? "වෘත්තීය ප්‍රවීණ උපදේශකවරු විසින් පාඨමාලාවන් මෙහෙයවීම" : "Courses Conducted by Professional Expert Instructors",
            content: isSinhala
                ? "දැනට තොරතුරු තාක්ෂණික ක්ෂේත්‍රයේ නියලී සිටින පළපුරුදුලත් මෘදුකාංග ඉංජිනේරුවන් විසින් මෙම පාඨමාලාවන් මෙහයවනූ ලබයි."
                : "These courses are conducted by experienced software engineers currently working in the IT field.",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
            )
        },
        {
            title: isSinhala ? "සෑම සිසුවකුටම වෘත්තීය පුහුණුවක් ලබාදීම" : "Professional Training for Every Student",
            content: isSinhala
                ? "අප ආයතනයේ පාඨමාලාවන් හදාරන සිසුන් හට ලංකාව තුල පිළිගත් තොරතුරු තාක්ෂණික ආයතන කිහිපයක වෘත්තීමය පුහුණුවක් ලබා දෙනු ඇත."
                : "Students studying our courses will receive professional training at several recognized IT institutions in Sri Lanka.",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
            )
        },
        {
            title: isSinhala ? "සියලුම පාඨමාලාවන් මාර්ගගත ක්‍රමයට (Online) පැවැත්වීම" : "All Courses Conducted Online",
            content: isSinhala
                ? "සියලුම පාඨමාලාවන් මාර්ගගත ක්‍රමයට හෙවත් Online පවත්වන ලබන හෙයින් සිසුන්ට පහසු ස්ථානයක සිට පාඨමාලාවන් හට සහභාගී විය හැක."
                : "All courses are conducted online, allowing students to participate from a convenient location.",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            )
        },
        {
            title: isSinhala ? "ප්‍රායෝගික ඉගැන්වීම් ක්‍රම භාවිතා කිරීම" : "Using Practical Teaching Methods",
            content: isSinhala
                ? "අප ආයතනයේ සියලුම පාඨමාලාවන් ප්‍රායෝගික ක්‍රියාකාරකම් මත පදනම් වන අතර සෑම සැසියක් අවසානේම සිසුන් හට තනි තනිවම කිරිමට ප්‍රායෝගික ක්‍රියාකාරකම් අපගේ ඉගනුම් කළමණාකරණ පද්ධතිය (LMS) හරහා සපයනු ලබයි."
                : "All our courses are based on practical activities, and at the end of each session, students are provided with practical activities to do individually through our Learning Management System (LMS).",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            )
        },
        {
            title: isSinhala ? "නොමිලේ programming competition පැවැත්වීම" : "Free Programming Competitions",
            content: isSinhala
                ? "සිසුන්ගේ coding skill, problem solving skill සහ soft skill වඩාත් ඔප මට්ටම් කිරීම සදහා අප විසින් නොමිලේ විවිධ වැඩමුලු නොමිලේ සංවිධානය කරනු ලබන අතර එම තරග වලින් සමත් වන සිසුන් හට වටිනා තෑගී පිරිනමණු ලබයි."
                : "We organize various free workshops to enhance students' coding skills, problem-solving skills, and soft skills, with valuable gifts awarded to successful competitors.",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            )
        },
        {
            title: isSinhala ? "මිලදී ගත යුතු වටිනා මෘදුකාංග හා වීඩීයෝ පාඩම්මාලා නොමිලේ සිසුන්ට ලබා දීම" : "Free Valuable Software and Video Tutorials for Students",
            content: isSinhala
                ? "Software development වලට අවශය වන JETBRAINS IDE's, Plugins, software deployment platforms වැනි මෘදුකාංග හා Laracast, udemy හා clean code වැනි platform තුල ඇති වටිනා පාඩම්මාලා සිසුන් හට නොමිලේ සපයනු ලබයි."
                : "Students are provided with valuable software needed for software development such as JETBRAINS IDEs, plugins, software deployment platforms, and video tutorials from platforms like Laracast, Udemy, and Clean Code, all free of charge.",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
            )
        },
        {
            title: isSinhala ? "සාධාරණ මිලකට හා පහසු ගෙවීමේ ක්‍රමයකට පාඨමාලා ගාස්තු ගෙවිම් කල හැකි වීම" : "Affordable Pricing and Flexible Payment Options",
            content: isSinhala
                ? "අප රට තුල වර්තමානයේ පවතින ආර්ථික අර්බුධය නිසාවෙන් සිසුන් හට ඉතා සධාරණ මිලකට අප විසින් මෙම පාඨමාලාවන් මෙහෙයවනු ලබන අතර සිසුන්ට පාඨමාලා ගාස්තු වාරික වශයෙන් ගෙවීම් සිදුකල හැක."
                : "Considering the current economic crisis in our country, we conduct these courses at a very reasonable price for students, with the option to pay course fees in installments.",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            )
        },
        {
            title: isSinhala ? "පාඨමාලාවන් සදහා වයස් සීමාවක් හෝ වෙනත් කිසිදු අධයාපනික සුදුසුකමක් අවශය නොවේ" : "No Age Limit or Educational Qualifications Required for Courses",
            content: isSinhala
                ? "අප ආයතනයේ සියලුම පාඨමාලාවන් කිසිදු වයස් බේදයකින් තොරව, මෘදුකාංග ඉංජිනේරුකරණය පිළිබදව අධ්‍යනය කිරීමට උනන්දු ඔනෑම පුද්ගලයකුට විවෘත වේ."
                : "All our courses are open to anyone interested in studying software engineering, regardless of age.",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
            )
        },
        {
            title: isSinhala ? "පාඨමාලාවන අතරතුර සිසුන්ට මෘදුකාංග සංවර්ධනය කර මුදල් ඉපැයීමට අවස්ථාව හිමි වීම" : "Opportunity to Earn Money by Developing Software During Courses",
            content: isSinhala
                ? "දේශීය හා විදේශීය සේවාදායකයන් සොයාගෙන ඔවුන්ට අවශය මෘදුකාංග සංවර්ධනය කර මුදල් ඉපැයීමට අවශය සියලුම දැනුම අප විසින් අප සිසුන් හට ලබා දෙනු ලැබේ."
                : "We provide all the necessary knowledge for students to find local and foreign clients and earn money by developing the software they need.",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            )
        }
    ];

    return (
        <div className="w-full py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#253859] to-[#3A5881] relative overflow-hidden">
            <FloatingShapes />

            <div className="absolute top-0 left-0 w-32 h-32 bg-gray-400 rounded-lg opacity-10 transform -translate-x-16 -translate-y-16"></div>
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-gray-400 rounded-lg opacity-10 transform translate-x-20 translate-y-20"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                <h2 className="text-3xl font-extrabold text-white text-center mb-6">
                    {isSinhala ? "💡 CodingGura තෝරාගන්නේ ඇයි?" : "💡 Why Choose CodingGura?"}
                </h2>
                <p className="text-xl text-center text-gray-200 mb-12 max-w-4xl mx-auto">
                    {isSinhala
                        ? "CodingGura හිදී, අපි ඔබේ සිහිල් සිහින සැබෑකම් බවට පත්කිරීමට කැපවී සිටිමු. අප සමඟ එකතු වීමෙන් ඔබට පහත සඳහන් ප්‍රධාන වටිනාකම් වලට ප්‍රවේශ විය හැකිය:"
                        : "At CodingGura, we are committed to helping you turn your dreams into reality. By joining us, you gain access to the following key values that set us apart:"}
                </p>

                <div className="space-y-6 relative z-20">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="w-full bg-gradient-to-r from-gray-800 to-gray-700 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:translate-y-[-2px]">
                            <button
                                className="w-full flex items-center justify-between p-6 focus:outline-none"
                                onClick={() => toggleCard(index)}
                            >
                                <div className="flex items-center">
                                    <div className="bg-gray-600 bg-opacity-30 p-3 rounded-lg mr-4 transition-transform duration-300 hover:scale-110">
                                        <div className="text-white">
                                            {benefit.icon}
                                        </div>
                                    </div>
                                    <h3 className="text-lg font-semibold text-white text-left">
                                        {benefit.title}
                                    </h3>
                                </div>
                                <svg
                                    className={`w-6 h-6 text-gray-300 transform transition-transform ${activeCard === index ? 'rotate-180' : ''}`}
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {activeCard === index && (
                                <div className="px-6 pb-6 ml-16 animate-fadeIn">
                                    <p className="text-gray-300">
                                        {benefit.content}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
                @keyframes float {
                    0% { transform: translateY(0) translateX(0) rotate(0deg); }
                    50% { transform: translateY(-20px) translateX(10px) rotate(5deg); }
                    100% { transform: translateY(0) translateX(20px) rotate(0deg); }
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default WhyChooseUs;