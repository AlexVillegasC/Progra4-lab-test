import { useEffect, useState } from "react";
import Confetti from "react-confetti";

const JSONBIN_URL = "https://api.jsonbin.io/v3/b/67b9580aad19ca34f80d7245";
const OPTION_LABELS = ["A", "B", "C", "D", "E", "F"];

function getAnswerClasses(index, selectedAnswer, correctAnswer) {
  const base =
    "relative flex items-center gap-3 w-full rounded-xl border-2 px-4 py-3 text-left text-[15px] font-medium transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2";

  if (selectedAnswer === null)
    return `${base} border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/60 text-gray-800 dark:text-gray-200 hover:border-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 hover:shadow-sm active:scale-[0.98]`;

  if (index === correctAnswer)
    return `${base} border-emerald-500 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 shadow-sm`;

  if (index === selectedAnswer && index !== correctAnswer)
    return `${base} border-red-400 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300`;

  return `${base} border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/40 text-gray-400 dark:text-gray-500 opacity-60 cursor-default`;
}

function getScoreMessage(score, total) {
  const pct = score / total;
  if (pct === 1) return { text: "¡Perfecto! 🏆", color: "text-emerald-600 dark:text-emerald-400" };
  if (pct >= 0.8) return { text: "¡Excelente trabajo!", color: "text-emerald-600 dark:text-emerald-400" };
  if (pct >= 0.5) return { text: "Buen intento, sigue practicando.", color: "text-amber-600 dark:text-amber-400" };
  return { text: "Necesitas repasar un poco más.", color: "text-red-500 dark:text-red-400" };
}

export default function QuizComponent() {
  const [preguntas, setPreguntas] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const fetchQuiz = async () => {
      const key = import.meta.env.VITE_JSONBIN_MASTER_KEY;

      if (!key) {
        setError("Missing VITE_JSONBIN_MASTER_KEY in .env");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(JSONBIN_URL, {
          headers: { "X-Master-Key": key },
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        setPreguntas(data.record);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchQuiz();
  }, []);

  const currentQuestion = preguntas[currentIndex];
  const isLast = currentIndex === preguntas.length - 1;

  const handleAnswerClick = (index) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    if (index === currentQuestion.correctAnswer) {
      setScore((s) => s + 1);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  };

  const handleNext = () => {
    if (isLast) {
      setFinished(true);
      if (score >= preguntas.length * 0.8) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 5000);
      }
    } else {
      setCurrentIndex((i) => i + 1);
      setSelectedAnswer(null);
      setShowConfetti(false);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setFinished(false);
    setShowConfetti(false);
  };

  // ── Loading ──────────────────────────────────────────────
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 pt-24">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-purple-200 border-t-purple-600" />
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Cargando preguntas…
        </p>
      </div>
    );
  }

  // ── Error ────────────────────────────────────────────────
  if (error) {
    return (
      <div className="mx-auto max-w-md pt-20 text-center">
        <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30 text-2xl">
          ⚠️
        </div>
        <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-gray-100">
          Error al cargar el quiz
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400">{error}</p>
      </div>
    );
  }

  // ── Results ──────────────────────────────────────────────
  if (finished) {
    const pct = Math.round((score / preguntas.length) * 100);
    const msg = getScoreMessage(score, preguntas.length);

    return (
      <div className="mx-auto max-w-md px-4 pt-12 text-center">
        {showConfetti && <Confetti />}

        <h2 className="mb-8 text-2xl font-bold text-gray-900 dark:text-gray-100">
          Resultados
        </h2>

        {/* Score ring */}
        <div className="relative mx-auto mb-6 h-40 w-40">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60" cy="60" r="52"
              fill="none" stroke="currentColor"
              className="text-gray-200 dark:text-gray-700"
              strokeWidth="10"
            />
            <circle
              cx="60" cy="60" r="52"
              fill="none"
              className="text-purple-500 transition-all duration-1000"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${(pct / 100) * 327} 327`}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-gray-900 dark:text-gray-100">
            {pct}%
          </span>
        </div>

        <p className="mb-1 text-lg font-semibold text-gray-800 dark:text-gray-200">
          {score} / {preguntas.length} correctas
        </p>
        <p className={`mb-8 text-sm font-medium ${msg.color}`}>{msg.text}</p>

        <button
          onClick={handleRestart}
          className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-purple-700 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2"
        >
          Reiniciar Quiz
        </button>
      </div>
    );
  }

  if (!currentQuestion) return null;

  const progress = ((currentIndex + 1) / preguntas.length) * 100;

  // ── Quiz ─────────────────────────────────────────────────
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-8">
      {showConfetti && <Confetti />}

      {/* Header bar */}
      <div className="mb-2 flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
        <span>
          Pregunta{" "}
          <span className="font-semibold text-gray-800 dark:text-gray-200">
            {currentIndex + 1}
          </span>{" "}
          de {preguntas.length}
        </span>
        <span className="rounded-full bg-purple-100 dark:bg-purple-900/30 px-3 py-0.5 text-xs font-semibold text-purple-700 dark:text-purple-300">
          Puntaje: {score}
        </span>
      </div>

      {/* Progress bar */}
      <div className="mb-6 h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
        <div
          className="h-full rounded-full bg-purple-500 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Question card */}
      <div className="rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 p-6 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold leading-snug text-gray-900 dark:text-gray-100">
          {currentQuestion.question}
        </h3>

        {currentQuestion.code && (
          <pre className="mb-5 overflow-x-auto rounded-xl bg-gray-900 p-4 text-sm leading-relaxed text-gray-100">
            <code>{currentQuestion.code}</code>
          </pre>
        )}

        {/* Answer options */}
        <div className="flex flex-col gap-3">
          {currentQuestion.answers.map((answer, index) => (
            <button
              key={index}
              onClick={() => handleAnswerClick(index)}
              disabled={selectedAnswer !== null && index !== selectedAnswer && index !== currentQuestion.correctAnswer}
              className={getAnswerClasses(index, selectedAnswer, currentQuestion.correctAnswer)}
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gray-100 dark:bg-gray-700 text-xs font-bold text-gray-600 dark:text-gray-300">
                {OPTION_LABELS[index]}
              </span>
              <span>{answer}</span>
              {selectedAnswer !== null && index === currentQuestion.correctAnswer && (
                <span className="ml-auto text-emerald-500">✓</span>
              )}
              {selectedAnswer === index && index !== currentQuestion.correctAnswer && (
                <span className="ml-auto text-red-400">✗</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Next button */}
      {selectedAnswer !== null && (
        <div className="mt-5 flex justify-end">
          <button
            onClick={handleNext}
            className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-purple-700 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2"
          >
            {isLast ? "Ver Resultados" : "Siguiente →"}
          </button>
        </div>
      )}
    </div>
  );
}
