import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion } from 'framer-motion';
import { useLanguage } from "../../Context/LanguageContext.tsx";

interface EmailFormProps {
    onClose: () => void;
}

function EmailForm({ onClose }: EmailFormProps) {
    const { isSinhala } = useLanguage();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        course: 'React Native'
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus('idle');

        try {
            await emailjs.send(
                "service_a4marrr",
                "template_5n0dc8m",
                formData,
                "EBTEkXxyPEY3kK66i"
            );
            setSubmitStatus('success');
            setFormData({
                name: '',
                email: '',
                phone: '',
                course: 'React Native'
            });
            setTimeout(() => onClose(), 2000);
        } catch (error) {
            console.error('Failed to send email:', error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    const translations = {
        formTitle: isSinhala ? "අපගේ අධ්‍යාපනික යාත්‍රාවට එකතු වන්න" : "Join Our Learning Journey",
        name: isSinhala ? "ඔබගේ සම්පූර්ණ නම" : "Full Name",
        email: isSinhala ? "ඊමේල් ලිපිනය" : "Email Address",
        phone: isSinhala ? "දුරකථන අංකය" : "Phone Number",
        course: isSinhala ? "ඉගෙනුම් වැඩසටහන" : "Program of Interest",
        selectCourse: isSinhala ? "ඔබගේ පාඨමාලාව තෝරන්න" : "Select Your Program",
        submit: isSinhala ? "අයදුම් කරන්න" : "Submit Application",
        close: isSinhala ? "ඉවත් වන්න" : "Close",
        successMessage: isSinhala ? "ඔබගේ අයදුම්පත සාර්ථකව යොමු විය!" : "Your Application Has Been Submitted Successfully!",
        errorMessage: isSinhala ? "යොමු කිරීම අසාර්ථක විය. කරුණාකර නැවත උත්සාහ කරන්න." : "Submission Failed. Please Try Again."
    };

    return (
        <div className="relative bg-gradient-to-br from-[#253859] to-[#3D5D87] rounded-2xl shadow-2xl overflow-hidden w-full max-w-2xl border border-blue-300 border-opacity-30">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-300 to-blue-400"></div>
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <button
              onClick={onClose}
              className="absolute top-0 right-0 w-8 h-8 border-2 border-blue-300 rounded-full flex items-center justify-center cursor-pointer hover:bg-[#253859] hover:bg-opacity-30 transition-colors group"
              aria-label={translations.close}
              title="Close"
            >
              <svg
                className="w-4 h-4 absolute text-blue-200 "
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>

            </button>
          </div>
            <div className="absolute bottom-4 left-4 flex space-x-2">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="w-3 h-3 bg-blue-300 rounded-full opacity-70"></div>
                ))}
            </div>

            <div className="p-8">
                <div className="flex justify-between items-center mb-8 mt-4">
                    <div>
                        <h3 className="text-3xl font-bold text-white mb-1">{translations.formTitle}</h3>
                        <p className="text-blue-200 text-sm">
                            {isSinhala
                                ? "අපගේ අධ්‍යාපනික වැඩසටහනට එකතු වන්න"
                                : "Join Our Academic Excellence Program"}
                        </p>

                    </div>

                </div>

                {submitStatus === 'success' ? (
                    <div className="text-center py-12">
                        <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-[#283d5e] bg-opacity-30 mb-6 border-2 border-green-300">
                            <svg className="h-10 w-10 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h4 className="text-2xl font-medium text-white mb-2">{translations.successMessage}</h4>
                        <p className="text-blue-200">{isSinhala ? "ඔබගේ ප්‍රතිචාරයට ස්තූතියි!" : "We'll connect with you soon!"}</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <div className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-blue-200 mb-2">
                                    {translations.name}
                                </label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-5 py-3 bg-[#283d5e] bg-opacity-30 border border-blue-300 border-opacity-30 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition text-white placeholder-blue-200 placeholder-opacity-50"
                                        placeholder={isSinhala ? "ඔබගේ නම" : "Enter your name"}
                                    />
                                    <div className="absolute right-3 top-3 text-blue-300">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-blue-200 mb-2">
                                    {translations.email}
                                </label>
                                <div className="relative">
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-5 py-3 bg-[#283d5e] bg-opacity-30 border border-blue-300 border-opacity-30 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition text-white placeholder-blue-200 placeholder-opacity-50"
                                        placeholder={isSinhala ? "ඔබගේ ඊමේල් ලිපිනය" : "your.email@example.com"}
                                    />
                                    <div className="absolute right-3 top-3 text-blue-300">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-blue-200 mb-2">
                                    {translations.phone}
                                </label>
                                <div className="relative">
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-5 py-3 bg-[#283d5e] bg-opacity-30 border border-blue-300 border-opacity-30 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition text-white placeholder-blue-200 placeholder-opacity-50"
                                        placeholder={isSinhala ? "දුරකථන අංකය" : "+94 77 123 4567"}
                                    />
                                    <div className="absolute right-3 top-3 text-blue-300">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <label htmlFor="course" className="block text-sm font-medium text-blue-200 mb-2">
                                    {translations.course}
                                </label>
                                <div className="relative">
                                    <select
                                        id="course"
                                        name="course"
                                        value={formData.course}
                                        onChange={handleInputChange}
                                        className="w-full px-5 py-3 bg-[#283d5e] bg-opacity-30 border border-blue-300 border-opacity-30 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition text-white appearance-none"
                                    >
                                        <option value="React Native">React Native Development</option>
                                        <option value="Full Stack">Full Stack Engineering</option>
                                        <option value="Laravel">Laravel Backend</option>
                                    </select>
                                    <div className="absolute right-3 top-3 text-blue-300 pointer-events-none">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {submitStatus === 'error' && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-6 p-4 bg-red-800 bg-opacity-30 text-red-200 rounded-xl text-sm border border-red-300 border-opacity-50"
                            >
                                <div className="flex items-center">
                                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    {translations.errorMessage}
                                </div>
                            </motion.div>
                        )}

                        <div className="mt-8 flex justify-end space-x-4">
                            <motion.button
                                type="button"
                                onClick={onClose}
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.98 }}
                                className="px-6 py-3 border border-blue-300 border-opacity-30 rounded-xl text-blue-200 hover:text-white hover:bg-[#253859] hover:bg-opacity-30 transition-colors"
                                disabled={isSubmitting}
                            >
                                {translations.close}
                            </motion.button>
                            <motion.button
                                type="submit"
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.98 }}
                                className={`px-6 py-3 rounded-xl text-white font-medium ${isSubmitting ? 'bg-blue-400' : 'bg-gradient-to-r from-blue-400 to-blue-500 hover:bg-[#253859]'} transition-colors flex items-center`}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <span className="flex items-center">
                                        <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        {isSinhala ? "යොමු කරමින්..." : "Transmitting..."}
                                    </span>
                                ) : (
                                    <>
                                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                        </svg>
                                        {translations.submit}
                                    </>
                                )}
                            </motion.button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}

export default EmailForm;