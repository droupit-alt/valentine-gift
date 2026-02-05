import { useEffect, useRef, useState, useCallback } from "react";
import confetti from "canvas-confetti";

// ==================== CONFIGURATION ====================
const CONFIG = {
    name: "Maryem",
    startDate: "2024-02-14", // Change this to your anniversary date
    valentinesDay: "2026-02-14",
    musicUrl: "https://www.bensound.com/bensound-music/bensound-love.mp3", // Romantic piano music
};

// ==================== MESSAGES ====================
const noMessages = [
    "Oh? 👀 You clicked No already?",
    "Wow. Bold choice. Very bold.",
    "Are you *sure* sure? Because my heart disagrees.",
    `${CONFIG.name}… that button is starting to look suspicious 😏`,
    "Okay but imagine saying No to *this face* 🥺",
    "This is getting awkward. Just say Yes already.",
    "At this point the No button is just decoration 😂",
    "Alright. Enough drama. You're clearly meant to say Yes 💖"
];

const reasonsILoveYou = [
    { emoji: "💫", reason: "Your smile lights up my entire world" },
    { emoji: "🌹", reason: "The way you laugh makes everything better" },
    { emoji: "💕", reason: "You understand me like no one else" },
    { emoji: "🌟", reason: "Every moment with you feels magical" },
    { emoji: "💖", reason: "Your kindness inspires me daily" },
    { emoji: "🦋", reason: "You make me want to be a better person" },
    { emoji: "🌈", reason: "Life is more colorful with you in it" },
    { emoji: "💝", reason: "You're my favorite hello and hardest goodbye" },
];

const quizQuestions = [
    {
        question: "What's my favorite thing about you?",
        options: ["Your smile", "Your heart", "Your laugh", "Everything!"],
        correct: 3
    },
    {
        question: "Where would I love to take you?",
        options: ["Paris", "Beach sunset", "Stargazing", "Anywhere with you"],
        correct: 3
    },
    {
        question: "What do I think when I see you?",
        options: ["Wow!", "I'm lucky", "My heart skips", "All of the above"],
        correct: 3
    },
    {
        question: "How much do I love you?",
        options: ["A lot", "So much", "Infinitely", "Beyond words"],
        correct: 3
    }
];

const loveLetterLines = [
    `Dear ${CONFIG.name},`,
    "",
    "From the moment I met you, I knew my life would never be the same.",
    "You bring a light into my world that I never knew was missing.",
    "Every day with you is a gift I treasure more than words can say.",
    "",
    "Your laughter is my favorite melody,",
    "Your smile is my guiding star,",
    "And your love is the greatest treasure I could ever find.",
    "",
    "I don't know what the future holds,",
    "But I know I want you in it.",
    "Today, tomorrow, and always.",
    "",
    "With all my heart,",
    "Forever Yours 💕"
];


// ==================== THEMES ====================
const themes = {
    pink: "from-pink-100 via-pink-200 to-rose-200",
    dark: "from-zinc-900 via-rose-900 to-black"
};

// ==================== HELPER FUNCTIONS ====================
function generateValentineMessage(name = "You") {
    const openers = [
        "I was going to write something simple, but my heart had other plans.",
        "I tried to be logical… then I thought about you.",
        "Some questions deserve special courage."
    ];
    const middles = [
        `Every moment with ${name} feels warmer and more real.`,
        `You make ordinary days unforgettable.`,
        `Being around you feels like home.`
    ];
    const closers = [
        "So here I am, hoping this makes you smile.",
        "This isn't just a question, it's a feeling.",
        "Just a heart being honest."
    ];
    const pick = a => a[Math.floor(Math.random() * a.length)];
    return `${pick(openers)} ${pick(middles)} ${pick(closers)}`;
}


// ==================== SUB-COMPONENTS ====================

// Floating Hearts Background
function FloatingHearts() {
    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {Array.from({ length: 18 }).map((_, i) => (
                <span
                    key={i}
                    className="absolute animate-float text-pink-400"
                    style={{
                        left: `${Math.random() * 100}%`,
                        fontSize: `${12 + Math.random() * 24}px`,
                        animationDuration: `${8 + Math.random() * 10}s`,
                        animationDelay: `${Math.random() * 5}s`
                    }}
                >
                    ❤️
                </span>
            ))}
        </div>
    );
}

// Sparkles Effect
function Sparkles() {
    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {Array.from({ length: 30 }).map((_, i) => (
                <span
                    key={i}
                    className="absolute animate-twinkle"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        fontSize: `${8 + Math.random() * 12}px`,
                        animationDelay: `${Math.random() * 3}s`,
                        animationDuration: `${2 + Math.random() * 2}s`
                    }}
                >
                    ✨
                </span>
            ))}
        </div>
    );
}

// Cursor Trail Component
function CursorTrail() {
    const [trails, setTrails] = useState([]);

    useEffect(() => {
        const handleMove = (e) => {
            const newTrail = {
                id: Date.now() + Math.random(),
                x: e.clientX,
                y: e.clientY,
            };
            setTrails(prev => [...prev.slice(-15), newTrail]);
        };

        window.addEventListener('mousemove', handleMove);
        return () => window.removeEventListener('mousemove', handleMove);
    }, []);

    useEffect(() => {
        const cleanup = setInterval(() => {
            setTrails(prev => prev.slice(1));
        }, 50);
        return () => clearInterval(cleanup);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-40">
            {trails.map((trail, i) => (
                <span
                    key={trail.id}
                    className="absolute animate-trail"
                    style={{
                        left: trail.x - 10,
                        top: trail.y - 10,
                        fontSize: `${12 + i}px`,
                        opacity: i / trails.length
                    }}
                >
                    💕
                </span>
            ))}
        </div>
    );
}

// Music Player
function MusicPlayer({ isPlaying, onToggle }) {
    return (
        <button
            onClick={onToggle}
            className="fixed bottom-4 right-4 z-50 bg-white/90 backdrop-blur-xl p-3 rounded-full shadow-lg hover:scale-110 transition"
            title={isPlaying ? "Mute music" : "Play music"}
        >
            {isPlaying ? "🔊" : "🔇"}
        </button>
    );
}


// Love Letter Component
function LoveLetter({ lines }) {
    const [visibleLines, setVisibleLines] = useState(0);

    useEffect(() => {
        if (visibleLines < lines.length) {
            const timer = setTimeout(() => setVisibleLines(v => v + 1), 300);
            return () => clearTimeout(timer);
        }
    }, [visibleLines, lines.length]);

    return (
        <div className="bg-amber-50/90 backdrop-blur rounded-2xl p-6 shadow-xl max-w-md mx-auto my-6 border-2 border-amber-200">
            <div className="font-handwriting text-xl text-amber-900 leading-relaxed">
                {lines.slice(0, visibleLines).map((line, i) => (
                    <p key={i} className="animate-slide-up min-h-[1.5em]">{line}</p>
                ))}
                {visibleLines < lines.length && (
                    <span className="animate-blink">|</span>
                )}
            </div>
        </div>
    );
}


// Reasons Cards
function ReasonsCards({ reasons }) {
    const [flipped, setFlipped] = useState({});

    const toggleFlip = (index) => {
        setFlipped(prev => ({ ...prev, [index]: !prev[index] }));
    };

    return (
        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto my-6">
            {reasons.slice(0, 6).map((item, i) => (
                <div
                    key={i}
                    className={`card-flip cursor-pointer ${flipped[i] ? "flipped" : ""}`}
                    onClick={() => toggleFlip(i)}
                >
                    <div className="card-flip-inner relative h-28">
                        <div className="card-front absolute inset-0 bg-gradient-to-br from-pink-400 to-rose-400 rounded-xl flex items-center justify-center text-4xl shadow-lg">
                            {item.emoji}
                        </div>
                        <div className="card-back absolute inset-0 bg-white rounded-xl flex items-center justify-center p-3 text-center text-sm font-medium text-pink-700 shadow-lg">
                            {item.reason}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}

// Quiz Component
function LoveQuiz({ questions, onComplete }) {
    const [currentQ, setCurrentQ] = useState(0);
    const [score, setScore] = useState(0);
    const [answered, setAnswered] = useState(false);
    const [selected, setSelected] = useState(null);

    const handleAnswer = (index) => {
        if (answered) return;
        setSelected(index);
        setAnswered(true);
        if (index === questions[currentQ].correct) {
            setScore(s => s + 1);
        }

        setTimeout(() => {
            if (currentQ < questions.length - 1) {
                setCurrentQ(c => c + 1);
                setAnswered(false);
                setSelected(null);
            } else {
                onComplete(score + (index === questions[currentQ].correct ? 1 : 0));
            }
        }, 1200);
    };

    const q = questions[currentQ];

    return (
        <div className="bg-white/90 backdrop-blur rounded-2xl p-6 max-w-md mx-auto my-6 shadow-xl">
            <div className="text-xs uppercase tracking-wider text-pink-400 mb-2">
                Question {currentQ + 1} of {questions.length}
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">{q.question}</h3>
            <div className="grid grid-cols-2 gap-3">
                {q.options.map((opt, i) => (
                    <button
                        key={i}
                        onClick={() => handleAnswer(i)}
                        disabled={answered}
                        className={`p-3 rounded-xl font-medium transition-all ${answered
                            ? i === q.correct
                                ? "bg-green-400 text-white scale-105"
                                : i === selected
                                    ? "bg-red-300 text-white"
                                    : "bg-gray-100 text-gray-400"
                            : "bg-pink-100 text-pink-700 hover:bg-pink-200 hover:scale-105"
                            }`}
                    >
                        {opt}
                    </button>
                ))}
            </div>
        </div>
    );
}

// Share Button
function ShareButton() {
    const [copied, setCopied] = useState(false);

    const handleShare = async () => {
        const shareData = {
            title: "Valentine's Gift 💕",
            text: "Someone special made this for you!",
            url: window.location.href,
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                await navigator.clipboard.writeText(window.location.href);
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            }
        } catch (err) {
            console.log("Share failed:", err);
        }
    };

    return (
        <button
            onClick={handleShare}
            className="mt-6 px-6 py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full font-medium hover:scale-105 transition shadow-lg"
        >
            {copied ? "Link Copied! ✓" : "Share This 💌"}
        </button>
    );
}

// ==================== MAIN COMPONENT ====================
export default function Valentine() {
    const zoneRef = useRef(null);
    const noBtnRef = useRef(null);
    const canvasRef = useRef(null);
    const audioRef = useRef(null);

    const [step, setStep] = useState("intro");
    const [theme, setTheme] = useState("pink");
    const [yesScale, setYesScale] = useState(1);
    const [noStage, setNoStage] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [quizScore, setQuizScore] = useState(null);
    const [celebrationPhase, setCelebrationPhase] = useState(0);

    // Initialize canvas for confetti
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const resize = () => {
            const dpr = Math.max(1, window.devicePixelRatio || 1);
            canvas.width = window.innerWidth * dpr;
            canvas.height = window.innerHeight * dpr;
        };
        resize();
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
    }, []);

    // Music control
    const toggleMusic = useCallback(() => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
                setIsPlaying(false);
            } else {
                audioRef.current.play()
                    .then(() => setIsPlaying(true))
                    .catch((err) => {
                        console.error('Audio play failed:', err);
                        alert('Could not play music. Please check the file exists.');
                    });
            }
        }
    }, [isPlaying]);

    const fireConfetti = () => {
        confetti({
            particleCount: 260,
            spread: 150,
            startVelocity: 60,
            origin: { x: 0.5, y: 0.5 }
        });
    };

    const fireHeartConfetti = () => {
        const shapes = ['circle'];
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ff69b4', '#ff1493', '#ff6b6b', '#ee4266'],
            shapes
        });
    };

    const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

    const moveNo = (x, y) => {
        if (!zoneRef.current || !noBtnRef.current) return;

        const zone = zoneRef.current.getBoundingClientRect();
        const btn = noBtnRef.current.getBoundingClientRect();

        let dx = btn.left + btn.width / 2 - x;
        let dy = btn.top + btn.height / 2 - y;
        const mag = Math.hypot(dx, dy) || 1;
        dx /= mag;
        dy /= mag;

        let left = btn.left - zone.left + dx * 160;
        let top = btn.top - zone.top + dy * 160;

        noBtnRef.current.style.left = clamp(left, 0, zone.width - btn.width) + "px";
        noBtnRef.current.style.top = clamp(top, 0, zone.height - btn.height) + "px";

        setYesScale(s => Math.min(2.3, s + 0.12));
    };

    // Advance celebration phases
    useEffect(() => {
        if (step === "celebration" && celebrationPhase < 4) {
            const timer = setTimeout(() => {
                setCelebrationPhase(p => p + 1);
                if (celebrationPhase === 0 || celebrationPhase === 2) {
                    fireHeartConfetti();
                }
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [step, celebrationPhase]);

    return (
        <div className={`min-h-screen bg-gradient-to-br ${themes[theme]} transition-colors duration-700`}>
            {/* Background Effects */}
            <FloatingHearts />
            <Sparkles />
            <CursorTrail />

            {/* Audio Element */}
            <audio
                ref={audioRef}
                src={CONFIG.musicUrl}
                loop
                preload="auto"
                onError={(e) => console.error('Audio error:', e)}
            />

            {/* Canvas for confetti */}
            <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-50" />

            {/* Theme Switcher */}
            <div className="fixed top-4 right-4 z-20 flex gap-2">
                {Object.keys(themes).map(t => (
                    <button
                        key={t}
                        onClick={() => setTheme(t)}
                        className={`w-8 h-8 rounded-full border-2 ${theme === t ? "border-white scale-110" : "border-white/40"
                            } transition`}
                        style={{ background: t === "pink" ? "#fb7185" : "#18181b" }}
                    />
                ))}
            </div>

            {/* Music Player */}
            <MusicPlayer isPlaying={isPlaying} onToggle={toggleMusic} />

            {/* Main Content */}
            <div className="min-h-screen flex items-center justify-center py-8 px-4">
                <main className="relative z-10 w-[92vw] max-w-xl rounded-3xl p-8 text-center shadow-2xl bg-white/80 backdrop-blur-xl">

                    {/* INTRO STEP */}
                    {step === "intro" && (
                        <div className="animate-pop">
                            <h1 className="text-4xl font-extrabold mb-4">Hey {CONFIG.name} 💕</h1>
                            <p className="mb-8 opacity-80">I have something important to ask you…</p>
                            <button
                                onClick={() => {
                                    setStep("question");
                                    if (audioRef.current) {
                                        audioRef.current.play().catch(() => { });
                                        setIsPlaying(true);
                                    }
                                }}
                                className="px-10 py-4 bg-pink-500 text-white rounded-full text-xl font-bold hover:scale-105 transition shadow-lg"
                            >
                                Continue →
                            </button>
                        </div>
                    )}

                    {/* QUESTION STEP */}
                    {step === "question" && (
                        <>
                            <h1 className="text-4xl font-extrabold mb-8">
                                Will you be my heart? 💖
                            </h1>
                            {noStage > 0 && (
                                <p className="uppercase tracking-widest text-xs text-gray-400 mb-2">
                                    Chapter {noStage}: Acceptance is loading…
                                </p>
                            )}

                            {noStage > 0 && (
                                <div className="mb-6 space-y-3">
                                    {noMessages.slice(0, noStage + 1).map((msg, i) => (
                                        <p
                                            key={i}
                                            className={`text-lg font-semibold animate-pop transition-all
                                            ${i === noStage
                                                    ? "text-pink-600 scale-105"
                                                    : "text-pink-400 opacity-70"
                                                }`}
                                        >
                                            {msg}
                                        </p>
                                    ))}
                                </div>
                            )}

                            <section
                                ref={zoneRef}
                                onPointerMove={e => {
                                    const b = noBtnRef.current.getBoundingClientRect();
                                    const d = Math.hypot(
                                        b.left + b.width / 2 - e.clientX,
                                        b.top + b.height / 2 - e.clientY
                                    );
                                    if (d < 140) moveNo(e.clientX, e.clientY);
                                }}
                                className="relative mx-auto w-full max-w-md h-40 touch-none"
                            >
                                <button
                                    onClick={() => {
                                        fireConfetti();
                                        setStep("celebration");
                                    }}
                                    style={{
                                        transform: `translateY(-50%) scale(${yesScale})`,
                                        boxShadow: yesScale > 1.6 ? "0 0 40px rgba(236,72,153,.9)" : undefined
                                    }}
                                    className="absolute left-[18%] top-1/2 bg-pink-500
                                            hover:bg-pink-600 text-white px-8 py-4 rounded-full
                                            font-bold shadow-lg transition animate-glow"
                                >
                                    Yes 💘
                                </button>

                                <button
                                    ref={noBtnRef}
                                    onClick={() => {
                                        setNoStage(s => {
                                            const next = Math.min(noMessages.length - 1, s + 1);
                                            if (next === noMessages.length - 1) {
                                                setTimeout(() => {
                                                    fireConfetti();
                                                    setStep("celebration");
                                                }, 1500);
                                            }
                                            return next;
                                        });
                                        setYesScale(s => Math.min(3.2, s + 0.3));
                                    }}
                                    className={`absolute left-[62%] top-1/2 -translate-y-1/2 
                                    px-8 py-4 rounded-full font-bold shadow-lg select-none
                                    transition-all duration-300
                                    ${noStage > 4 ? "opacity-60 rotate-6" : ""}
                                    ${noStage > 6 ? "scale-75 blur-[1px]" : ""}
                                    bg-gray-200`}
                                >
                                    No 😐
                                </button>
                            </section>
                        </>
                    )}

                    {/* CELEBRATION STEP */}
                    {step === "celebration" && (
                        <div className="animate-pop">
                            <h2 className="text-5xl font-extrabold text-pink-600 animate-glow mb-4">
                                YAY 💖🎉
                            </h2>
                            <p className="max-w-md mx-auto opacity-90 mb-6">
                                {generateValentineMessage(CONFIG.name)}
                            </p>

                            {/* Phase 0: Initial celebration */}
                            <img
                                className="mx-auto max-w-xs rounded-xl shadow-lg"
                                src="https://media.giphy.com/media/26ufdipQqU2lhNA4g/giphy.gif"
                                alt="Fireworks"
                            />

                            {/* Phase 1: Reasons Cards */}
                            {celebrationPhase >= 1 && (
                                <div className="mt-8 animate-slide-up">
                                    <h3 className="text-2xl font-bold text-pink-600 mb-4">Reasons I Love You 💕</h3>
                                    <p className="text-sm text-gray-500 mb-2">Tap cards to reveal!</p>
                                    <ReasonsCards reasons={reasonsILoveYou} />
                                </div>
                            )}



                            {/* Phase 3: Quiz */}
                            {celebrationPhase >= 3 && quizScore === null && (
                                <div className="mt-8 animate-slide-up">
                                    <h3 className="text-2xl font-bold text-pink-600 mb-4">Love Quiz 💝</h3>
                                    <LoveQuiz
                                        questions={quizQuestions}
                                        onComplete={(score) => {
                                            setQuizScore(score);
                                            fireConfetti();
                                        }}
                                    />
                                </div>
                            )}

                            {/* Quiz Result */}
                            {quizScore !== null && (
                                <div className="mt-6 p-4 bg-pink-100 rounded-2xl animate-pop">
                                    <p className="text-xl font-bold text-pink-600">
                                        Quiz Score: {quizScore}/{quizQuestions.length} 💯
                                    </p>
                                    <p className="text-pink-500">
                                        {quizScore === quizQuestions.length
                                            ? "Perfect! You know my heart so well! 💖"
                                            : "You're learning my heart more each day! 💕"}
                                    </p>
                                </div>
                            )}

                            {/* Phase 4: Love Letter */}
                            {celebrationPhase >= 4 && (
                                <div className="mt-8 animate-slide-up">
                                    <h3 className="text-2xl font-bold text-pink-600 mb-4">A Letter For You 💌</h3>
                                    <LoveLetter lines={loveLetterLines} />
                                </div>
                            )}

                            {/* Share Button */}
                            {celebrationPhase >= 2 && <ShareButton />}
                        </div>
                    )}

                </main>
            </div>
        </div>
    );
}
