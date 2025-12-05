'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { CheckCircle, Circle, Clock } from 'lucide-react'

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: number
}

const quizData: Question[] = [
  {
    id: 1,
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correctAnswer: 2
  },
  {
    id: 2,
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: 1
  },
  {
    id: 3,
    question: "What is the largest mammal in the world?",
    options: ["African Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
    correctAnswer: 1
  },
  {
    id: 4,
    question: "In which year did World War II end?",
    options: ["1943", "1944", "1945", "1946"],
    correctAnswer: 2
  },
  {
    id: 5,
    question: "What is the chemical symbol for gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    correctAnswer: 2
  },
  {
    id: 6,
    question: "Which is the smallest country in the world?",
    options: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"],
    correctAnswer: 1
  },
  {
    id: 7,
    question: "What is the longest river in the world?",
    options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
    correctAnswer: 1
  },
  {
    id: 8,
    question: "Who painted the Mona Lisa?",
    options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
    correctAnswer: 2
  }
]

export default function QuizApp() {
  const [quizStarted, setQuizStarted] = useState(false)
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [timeLeft, setTimeLeft] = useState(600) // 10 minutes in seconds
  const [timerActive, setTimerActive] = useState(false)

  useEffect(() => {
    let timer: NodeJS.Timeout
    if (timerActive && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setTimerActive(false)
            handleSubmitQuiz()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(timer)
  }, [timerActive, timeLeft])

  const startQuiz = () => {
    setQuizStarted(true)
    setTimerActive(true)
    setCurrentQuestion(0)
    setAnswers({})
    setQuizCompleted(false)
    setTimeLeft(600)
  }

  const handleAnswerSelect = (questionId: number, answerIndex: number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }))
  }

  const handleNext = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(prev => prev + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1)
    }
  }

  const goToQuestion = (questionIndex: number) => {
    setCurrentQuestion(questionIndex)
  }

  const handleSubmitQuiz = () => {
    setTimerActive(false)
    setQuizCompleted(true)
  }

  const restartQuiz = () => {
    setQuizStarted(false)
    setQuizCompleted(false)
    setCurrentQuestion(0)
    setAnswers({})
    setTimeLeft(600)
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const calculateScore = () => {
    let correct = 0
    quizData.forEach(question => {
      if (answers[question.id] === question.correctAnswer) {
        correct++
      }
    })
    return {
      correct,
      total: quizData.length,
      percentage: Math.round((correct / quizData.length) * 100)
    }
  }

  if (!quizStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900">
              Welcome to Quiz Master
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto">
              Test your knowledge with our engaging multiple-choice quiz. Answer 8 questions across various topics and see how well you score!
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <Card className="p-6">
              <div className="text-3xl mb-2">📝</div>
              <h3 className="font-semibold text-lg mb-2">8 Questions</h3>
              <p className="text-gray-600">Covering various topics from geography to history</p>
            </Card>
            
            <Card className="p-6">
              <div className="text-3xl mb-2">⏱️</div>
              <h3 className="font-semibold text-lg mb-2">10 Minutes</h3>
              <p className="text-gray-600">Take your time, but keep an eye on the clock</p>
            </Card>
            
            <Card className="p-6">
              <div className="text-3xl mb-2">🏆</div>
              <h3 className="font-semibold text-lg mb-2">Get Scored</h3>
              <p className="text-gray-600">See your results and detailed performance</p>
            </Card>
          </div>
          
          <Button 
            onClick={startQuiz}
            size="lg"
            className="mt-8 px-8 py-4 text-lg font-semibold bg-blue-600 hover:bg-blue-700 transform hover:scale-105 transition-all duration-200"
          >
            Start Quiz
          </Button>
        </div>
      </div>
    )
  }

  if (quizCompleted) {
    const score = calculateScore()
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-gray-900">
              Quiz Completed! 🎉
            </CardTitle>
            <div className="text-6xl font-bold text-blue-600 my-4">
              {score.percentage}%
            </div>
            <p className="text-xl text-gray-600">
              You got {score.correct} out of {score.total} questions correct
            </p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Question Review:</h3>
              {quizData.map((question, index) => {
                const userAnswer = answers[question.id]
                const isCorrect = userAnswer === question.correctAnswer
                
                return (
                  <div key={question.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">Question {index + 1}</span>
                      {isCorrect ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : (
                        <Circle className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                    <p className="text-gray-700 mb-2">{question.question}</p>
                    <div className="text-sm space-y-1">
                      <p className="text-gray-600">
                        Your answer: <span className={isCorrect ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
                          {userAnswer !== undefined ? question.options[userAnswer] : "Not answered"}
                        </span>
                      </p>
                      {!isCorrect && (
                        <p className="text-gray-600">
                          Correct answer: <span className="text-green-600 font-medium">
                            {question.options[question.correctAnswer]}
                          </span>
                        </p>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
            
            <Button 
              onClick={restartQuiz}
              className="w-full py-3 text-lg font-semibold"
            >
              Take Quiz Again
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const currentQ = quizData[currentQuestion]
  const progress = ((currentQuestion + 1) / quizData.length) * 100

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header with Timer */}
      <div className="bg-white shadow-sm border-b px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Clock className="w-5 h-5 text-gray-500" />
            <span className={`font-mono font-semibold ${timeLeft < 60 ? 'text-red-600' : 'text-gray-700'}`}>
              {formatTime(timeLeft)}
            </span>
          </div>
          <div className="text-sm text-gray-600">
            Question {currentQuestion + 1} of {quizData.length}
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white px-4 py-2">
        <div className="max-w-4xl mx-auto">
          <Progress value={progress} className="h-2" />
        </div>
      </div>

      {/* Question Navigation */}
      <div className="bg-white border-b px-4 py-3">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap gap-2 justify-center">
            {quizData.map((_, index) => {
              const isAnswered = answers[quizData[index].id] !== undefined
              const isCurrent = index === currentQuestion
              
              return (
                <Button
                  key={index}
                  variant={isCurrent ? "default" : "outline"}
                  size="sm"
                  onClick={() => goToQuestion(index)}
                  className={`w-10 h-10 p-0 ${
                    isCurrent 
                      ? 'bg-blue-600 hover:bg-blue-700' 
                      : isAnswered 
                        ? 'bg-green-100 border-green-300 text-green-700 hover:bg-green-200' 
                        : 'hover:bg-gray-100'
                  }`}
                >
                  {index + 1}
                </Button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Main Quiz Content */}
      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-gray-900">
              {currentQ.question}
            </CardTitle>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <RadioGroup
              value={answers[currentQ.id]?.toString() || ""}
              onValueChange={(value) => handleAnswerSelect(currentQ.id, parseInt(value))}
              className="space-y-3"
            >
              {currentQ.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                  <Label 
                    htmlFor={`option-${index}`} 
                    className="flex-1 cursor-pointer text-gray-700"
                  >
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>

            <div className="flex items-center justify-between pt-4">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className="px-6"
              >
                Previous
              </Button>
              
              <div className="flex items-center space-x-2">
                {answers[currentQ.id] !== undefined && (
                  <Badge variant="secondary" className="bg-green-100 text-green-700">
                    Answered
                  </Badge>
                )}
              </div>

              {currentQuestion === quizData.length - 1 ? (
                <Button
                  onClick={handleSubmitQuiz}
                  className="px-6 bg-green-600 hover:bg-green-700"
                >
                  Submit Quiz
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  className="px-6"
                >
                  Next
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}