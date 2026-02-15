import { Terminal as TerminalIcon } from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';

interface TerminalProps {
    onClose: () => void;
}

type Command = {
    input: string;
    output: string[];
};

const commands: Record<string, string[]> = {
    help: [
        'Available commands:',
        '  about       - Learn about Saurab',
        '  skills      - View technical skills',
        '  projects    - List recent projects',
        '  education   - Educational background',
        '  contact     - Get contact information',
        '  experience  - Work experience',
        '  socials     - Social media links',
        '  clear       - Clear terminal',
        '  help        - Show this help message',
    ],
    about: [
        'Saurab Kumar Chaudhary',
        '─────────────────────────────────',
        'Cloud Architect and Devops Engineer',
        '',
        'I design and manage cloud infrastructure to support',
        'scalable, secure, and reliable applications. My focus is on,',
        'cloud computing, deployment, and building efficient systems.',
        '',
        'I love bringing ideas to life through creativity,',
        'constantly learning new technologies to solve',
        'challenging problems.',
    ],
    skills: [
        'Technical Skills',
        '─────────────────────────────────',
        '',
        '📘 Programming Languages:',
        '   Python, C++, SQL, Java, HTML/CSS',
        '',
        '📊 Cloud Architect & Devops Engineer:',
        '   AWS, Google Cloud, Microsoft Azure, Kubernetes',
        '   Modern Infrastructure',
        '',
        '🗄️ Backend & Databases:',
        '   FastAPI, Django, PostgreSQL, SQLAlchemy',
        '   Pydantic, Alembic, SQLite',
        '',
        '🛠️ Tools & DevOps:',
        '   Git, GitHub, Docker, Netlify, Figma',
    ],
    projects: [
        'Recent Projects',
        '─────────────────────────────────',
        '',
        '1. C++ Menu - Driven DSA Library',
        '   → DSA Library for the Beginner',
        '   → Tech: C++, DSA, HTML, CSS',
        '   → Summer Training Project',
        '',
        '2. Cafe website - Hosted on AWS Cloud Platform',
        '   → Cafe dashboard',
        '   → Tech: HTML, CSS, EC2, AWS, S3, CloudFront',
        '   → Live Dashboard Available',
        '',
        '3. Patent Tracker',
        '   → Patent Tracker dashboard',
        '   → Tech: HTML, CSS, DSA, JAVASCRIPT',
        '   → Patent Submissions Analysis',
    ],
    education: [
        'Education',
        '─────────────────────────────────',
        '',
        '🎓 B.Tech in Computer Science',
        '   LPU, Punjab',
        '   2023 - 2027 (Current)',
        '   Specializing in Cloud Computing',
        '',
        '🎓 (+2) NEB - Science Stream',
        '   Everest Secondary School, Biratnagar',
        '   2021 - 2023',
        '   Mathematics & Computer Science',
        '',
        '📚 Recent Certifications:',
        '   • Human Computer Interaction - NPTEL (Oct 2025)',
        '   • Cloud Architecture  - AWS Academy (Jan 2026)',
        '   • DSA With C++ - Splen Tech (Aug 2025)',
        '   • Packet Switching Networks - Coursera (Oct 2024)',
        '   • Computer Networking - Google (Sep 2024)',
    ],
    contact: [
        'Contact Information',
        '─────────────────────────────────',
        '',
        '📧 Email: csaurav682@gmail.com',
        '📱 Phone: +91 9234588652',
        '📍 Location: Biratnagar, Koshi, Nepal',
        '',
        '🔗 Social Links:',
        '   GitHub:   https://github.com/chaudharysaurab',
        '   LinkedIn: https://www.linkedin.com/in/saurav-chaudhary-3a37472b2/',
        '',
        '💡 Status: Available for projects and collaborations',
    ],
    experience: [
        'Experience & Work',
        '─────────────────────────────────',
        '',
        '💼 DSA With C++',
        '   Angaar Batch - Splen Tech',
        '   Jun/Aug 2025',
        '   → Complete DSA',
        '   → Develop DSA Menu Library',
        '   → Authentication & CRUD operations',
        '',
        '🚀 Currently Working On:',
        '   • Cloud Achitect and Devops Tools',
        '   • Building scalable Cloud system',
        '   • Interactive Cloud Solution',
        '',
        '✅ Available For:',
        '   • Internships',
        '   • Freelance projects',
        '   • Collaborative opportunities',
    ],
    socials: [
        'Social Media & Links',
        '─────────────────────────────────',
        '',
        '🐙 GitHub',
        '   https://github.com/chaudharysaurab',
        '',
        '💼 LinkedIn',
        '   https://www.linkedin.com/in/saurav-chaudhary-3a37472b2/',
        '',
        '📧 Email',
        '   csaurav682@gmail.com',
        '',
        '🌐 Portfolio',
        '   You\'re already here! 😊',
    ],
};

export function Terminal({ onClose }: TerminalProps) {
    const [history, setHistory] = useState<Command[]>([
        {
            input: '',
            output: [
                'Welcome to Saurab\'s Portfolio Terminal v1.0',
                'Type "help" for available commands.',
                '',
            ],
        },
    ]);
    const [currentInput, setCurrentInput] = useState('');
    const [isVisible, setIsVisible] = useState(false);
    const terminalRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Smooth entrance animation
    useEffect(() => {
        requestAnimationFrame(() => {
            setIsVisible(true);
        });
    }, []);

    // Auto-scroll with smooth behavior
    useEffect(() => {
        if (terminalRef.current) {
            terminalRef.current.scrollTo({
                top: terminalRef.current.scrollHeight,
                behavior: 'smooth'
            });
        }
    }, [history]);

    // Keep input focused
    useEffect(() => {
        const timer = setTimeout(() => {
            inputRef.current?.focus();
        }, 100);
        return () => clearTimeout(timer);
    }, [history]);

    const handleCommand = useCallback((cmd: string) => {
        const trimmedCmd = cmd.trim().toLowerCase();

        if (trimmedCmd === 'clear') {
            setHistory([]);
            return;
        }

        let output: string[];

        if (trimmedCmd === '') {
            output = [];
        } else if (commands[trimmedCmd]) {
            output = commands[trimmedCmd];
        } else {
            output = [
                `Command not found: ${trimmedCmd}`,
                'Type "help" for available commands.',
            ];
        }

        setHistory(prev => [...prev, { input: cmd, output }]);
    }, []);

    const handleSubmit = useCallback((e: React.FormEvent) => {
        e.preventDefault();
        if (currentInput.trim()) {
            handleCommand(currentInput);
            setCurrentInput('');
        }
    }, [currentInput, handleCommand]);

    const handleTerminalClick = useCallback(() => {
        inputRef.current?.focus();
    }, []);

    const handleClose = useCallback(() => {
        setIsVisible(false);
        setTimeout(onClose, 200);
    }, [onClose]);

    return (
        <div
            className={`fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50 transition-opacity duration-200 ${isVisible ? 'opacity-100' : 'opacity-0'
                }`}
            onClick={handleClose}
        >
            <div
                className={`bg-gray-900 rounded-xl w-full max-w-3xl shadow-2xl border border-gray-700/50 overflow-hidden transform transition-all duration-200 ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
                    }`}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Terminal Header */}
                <div className="bg-gray-800/90 px-4 py-3 flex items-center justify-between border-b border-gray-700/50 backdrop-blur-sm">
                    <div className="flex items-center gap-2">
                        <button
                            onClick={handleClose}
                            className="w-3 h-3 bg-red-500 rounded-full hover:bg-red-600 transition-colors duration-150 active:scale-95"
                            aria-label="Close terminal"
                        />
                        <button
                            className="w-3 h-3 bg-yellow-500 rounded-full hover:bg-yellow-600 transition-colors duration-150 active:scale-95"
                            aria-label="Minimize"
                        />
                        <button
                            className="w-3 h-3 bg-green-500 rounded-full hover:bg-green-600 transition-colors duration-150 active:scale-95"
                            aria-label="Maximize"
                        />
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-sm select-none">
                        <TerminalIcon className="w-4 h-4" />
                        <span>terminal</span>
                    </div>
                    <div className="w-16" />
                </div>

                {/* Terminal Body */}
                <div
                    ref={terminalRef}
                    onClick={handleTerminalClick}
                    className="bg-gray-950 text-green-400 font-mono text-sm p-6 h-[500px] overflow-y-auto cursor-text scroll-smooth overscroll-contain"
                    style={{
                        scrollbarWidth: 'thin',
                        scrollbarColor: '#4b5563 transparent'
                    }}
                >
                    {/* Command History */}
                    {history.map((cmd, i) => (
                        <div key={i} className="mb-4 animate-in fade-in duration-150">
                            {cmd.input && (
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="text-blue-400 select-none">➜</span>
                                    <span className="text-purple-400 select-none">~</span>
                                    <span className="text-white">{cmd.input}</span>
                                </div>
                            )}
                            {cmd.output.map((line, j) => (
                                <div key={j} className="text-gray-300 pl-6 leading-relaxed">
                                    {line}
                                </div>
                            ))}
                        </div>
                    ))}

                    {/* Current Input */}
                    <form onSubmit={handleSubmit} className="flex items-center gap-2">
                        <span className="text-blue-400 select-none">➜</span>
                        <span className="text-purple-400 select-none">~</span>
                        <input
                            ref={inputRef}
                            type="text"
                            value={currentInput}
                            onChange={(e) => setCurrentInput(e.target.value)}
                            className="flex-1 bg-transparent outline-none text-white caret-green-400"
                            spellCheck="false"
                            autoComplete="off"
                            autoCorrect="off"
                            autoCapitalize="off"
                        />
                    </form>
                </div>
            </div>

            <style>{`
                @keyframes fade-in {
                    from {
                        opacity: 0;
                        transform: translateY(-4px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                .animate-in {
                    animation: fade-in 150ms ease-out;
                }

                /* Custom scrollbar for webkit browsers */
                div::-webkit-scrollbar {
                    width: 8px;
                }
                
                div::-webkit-scrollbar-track {
                    background: transparent;
                }
                
                div::-webkit-scrollbar-thumb {
                    background: #4b5563;
                    border-radius: 4px;
                }
                
                div::-webkit-scrollbar-thumb:hover {
                    background: #6b7280;
                }
            `}</style>
        </div>
    );
}