"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { CheckCircle2, XCircle, Trophy, Clock, Brain, ArrowRight } from "lucide-react"

const quizQuestions = [
  {
    id: 1,
    question: "¿Cuál es el lenguaje de programación más utilizado para desarrollo web frontend?",
    options: ["Python", "JavaScript", "Java", "C++"],
    correctAnswer: 1,
    category: "Programación",
  },
  {
    id: 2,
    question: "¿Qué significa HTML?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Home Tool Markup Language",
      "Hyperlinks and Text Markup Language",
    ],
    correctAnswer: 0,
    category: "Desarrollo Web",
  },
  {
    id: 3,
    question: "¿Cuál es la función principal de CSS?",
    options: ["Crear bases de datos", "Estilizar páginas web", "Programar lógica del servidor", "Gestionar usuarios"],
    correctAnswer: 1,
    category: "Desarrollo Web",
  },
  {
    id: 4,
    question: "¿Qué es React?",
    options: ["Un lenguaje de programación", "Una base de datos", "Una librería de JavaScript", "Un sistema operativo"],
    correctAnswer: 2,
    category: "Frameworks",
  },
  {
    id: 5,
    question: "¿Cuál es el puerto por defecto de un servidor HTTP?",
    options: ["8080", "443", "80", "3000"],
    correctAnswer: 2,
    category: "Redes",
  },
]

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>(new Array(quizQuestions.length).fill(false))
  const [quizCompleted, setQuizCompleted] = useState(false)

  const handleAnswerSelect = (answerIndex: number) => {
    if (!answeredQuestions[currentQuestion]) {
      setSelectedAnswer(answerIndex)
    }
  }

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return

    const isCorrect = selectedAnswer === quizQuestions[currentQuestion].correctAnswer
    if (isCorrect) {
      setScore(score + 1)
    }

    const newAnsweredQuestions = [...answeredQuestions]
    newAnsweredQuestions[currentQuestion] = true
    setAnsweredQuestions(newAnsweredQuestions)
    setShowResult(true)
  }

  const handleNextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setQuizCompleted(true)
    }
  }

  const handleRestartQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setAnsweredQuestions(new Array(quizQuestions.length).fill(false))
    setQuizCompleted(false)
  }

  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100

  if (quizCompleted) {
    const percentage = (score / quizQuestions.length) * 100

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
        <DashboardHeader />

        <main className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-3xl shadow-xl p-12 text-center space-y-8">
              <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto">
                <Trophy className="w-12 h-12 text-white" />
              </div>

              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-4 font-heading">¡Quiz Completado!</h1>
                <p className="text-lg text-gray-600">Has terminado el quiz exitosamente</p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8">
                <p className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2">
                  {score}/{quizQuestions.length}
                </p>
                <p className="text-xl text-gray-700 font-semibold">Respuestas Correctas</p>
                <p className="text-3xl font-bold text-gray-900 mt-4">{percentage.toFixed(0)}%</p>
              </div>

              <div className="space-y-3">
                <Button onClick={handleRestartQuiz} size="lg" className="w-full rounded-xl text-lg">
                  Reintentar Quiz
                </Button>
                <Button variant="outline" size="lg" className="w-full rounded-xl text-lg bg-transparent" asChild>
                  <a href="/dashboard">Volver al Dashboard</a>
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    )
  }

  const question = quizQuestions[currentQuestion]
  const isCorrect = selectedAnswer === question.correctAnswer

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 font-heading">Quiz Game</h1>
            <p className="text-lg text-gray-600">Pon a prueba tus conocimientos</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
              <Brain className="w-6 h-6 text-purple-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{currentQuestion + 1}</p>
              <p className="text-xs text-gray-600">de {quizQuestions.length}</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
              <Trophy className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{score}</p>
              <p className="text-xs text-gray-600">Correctas</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
              <Clock className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{Math.round(progress)}%</p>
              <p className="text-xs text-gray-600">Progreso</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Question Card */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 space-y-8">
            <div>
              <Badge className="mb-4">{question.category}</Badge>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 font-heading">{question.question}</h2>
            </div>

            {/* Options */}
            <div className="space-y-4">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index
                const isCorrectOption = index === question.correctAnswer
                const showCorrect = showResult && isCorrectOption
                const showIncorrect = showResult && isSelected && !isCorrect

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={answeredQuestions[currentQuestion]}
                    className={`w-full p-5 rounded-2xl border-2 text-left transition-all duration-300 ${
                      showCorrect
                        ? "border-green-500 bg-green-50"
                        : showIncorrect
                          ? "border-red-500 bg-red-50"
                          : isSelected
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-blue-300 hover:bg-blue-50"
                    } ${answeredQuestions[currentQuestion] ? "cursor-not-allowed" : "cursor-pointer"}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-medium text-gray-900">{option}</span>
                      {showCorrect && <CheckCircle2 className="w-6 h-6 text-green-600" />}
                      {showIncorrect && <XCircle className="w-6 h-6 text-red-600" />}
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Result Message */}
            {showResult && (
              <div
                className={`p-6 rounded-2xl ${
                  isCorrect ? "bg-green-50 border-2 border-green-200" : "bg-red-50 border-2 border-red-200"
                }`}
              >
                <p className={`text-lg font-semibold ${isCorrect ? "text-green-800" : "text-red-800"}`}>
                  {isCorrect ? "¡Correcto! Excelente trabajo" : "Incorrecto. Sigue intentando"}
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4">
              {!showResult ? (
                <Button
                  onClick={handleSubmitAnswer}
                  disabled={selectedAnswer === null}
                  size="lg"
                  className="w-full rounded-xl text-lg"
                >
                  Confirmar Respuesta
                </Button>
              ) : (
                <Button onClick={handleNextQuestion} size="lg" className="w-full rounded-xl text-lg">
                  {currentQuestion < quizQuestions.length - 1 ? "Siguiente Pregunta" : "Ver Resultados"}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
