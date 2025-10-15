"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Brain, Clock, Star, CreditCard, CheckCircle, Trophy, Target } from 'lucide-react'

interface Question {
  id: number
  question: string
  options: string[]
  correct: number
  difficulty: 'easy' | 'medium' | 'hard'
}

const questions: Question[] = [
  // Questões Fáceis (1-12)
  { id: 1, question: "Qual número vem depois de 7 na sequência: 1, 3, 5, 7, ?", options: ["8", "9", "10", "11"], correct: 1, difficulty: 'easy' },
  { id: 2, question: "Se todos os gatos são animais e alguns animais são pretos, então:", options: ["Todos os gatos são pretos", "Alguns gatos podem ser pretos", "Nenhum gato é preto", "Todos os animais são gatos"], correct: 1, difficulty: 'easy' },
  { id: 3, question: "Complete a sequência: A, C, E, G, ?", options: ["H", "I", "J", "K"], correct: 1, difficulty: 'easy' },
  { id: 4, question: "Quantos triângulos há na figura de um hexágono dividido em 6 partes iguais?", options: ["6", "12", "18", "24"], correct: 0, difficulty: 'easy' },
  { id: 5, question: "Se 2 + 2 = 4, então 20 + 20 = ?", options: ["40", "44", "400", "22"], correct: 0, difficulty: 'easy' },
  { id: 6, question: "Qual palavra não pertence ao grupo: Carro, Bicicleta, Avião, Mesa", options: ["Carro", "Bicicleta", "Avião", "Mesa"], correct: 3, difficulty: 'easy' },
  { id: 7, question: "Complete: 2, 4, 8, 16, ?", options: ["24", "32", "30", "20"], correct: 1, difficulty: 'easy' },
  { id: 8, question: "Se João é mais alto que Pedro e Pedro é mais alto que Maria, então:", options: ["Maria é mais alta que João", "João é mais alto que Maria", "Pedro é o mais alto", "Não é possível determinar"], correct: 1, difficulty: 'easy' },
  { id: 9, question: "Quantas letras tem a palavra 'INTELIGÊNCIA'?", options: ["11", "12", "13", "10"], correct: 1, difficulty: 'easy' },
  { id: 10, question: "Complete a analogia: Livro está para Ler assim como Comida está para:", options: ["Cozinhar", "Comer", "Comprar", "Guardar"], correct: 1, difficulty: 'easy' },
  { id: 11, question: "Qual é o próximo número: 1, 4, 9, 16, ?", options: ["20", "25", "24", "30"], correct: 1, difficulty: 'easy' },
  { id: 12, question: "Se um relógio marca 3:15, que ângulo formam os ponteiros?", options: ["90°", "7.5°", "82.5°", "45°"], correct: 1, difficulty: 'easy' },

  // Questões Médias (13-24)
  { id: 13, question: "Complete a sequência: 3, 7, 15, 31, ?", options: ["47", "63", "55", "71"], correct: 1, difficulty: 'medium' },
  { id: 14, question: "Se CASA = 31 e MESA = 41, quanto vale PESO?", options: ["51", "49", "47", "53"], correct: 1, difficulty: 'medium' },
  { id: 15, question: "Quantos cubos pequenos formam um cubo 4x4x4?", options: ["16", "32", "48", "64"], correct: 3, difficulty: 'medium' },
  { id: 16, question: "Complete: ?, 13, 21, 34, 55", options: ["5", "8", "3", "2"], correct: 1, difficulty: 'medium' },
  { id: 17, question: "Se 5 máquinas fazem 5 produtos em 5 minutos, quantas máquinas fazem 100 produtos em 100 minutos?", options: ["5", "20", "25", "100"], correct: 0, difficulty: 'medium' },
  { id: 18, question: "Qual figura completa o padrão: ○△□ ○△? ○?□", options: ["△", "○", "□", "◇"], correct: 0, difficulty: 'medium' },
  { id: 19, question: "Se todos os A são B, e alguns B são C, então:", options: ["Todos os A são C", "Alguns A podem ser C", "Nenhum A é C", "Todos os C são A"], correct: 1, difficulty: 'medium' },
  { id: 20, question: "Complete a série: 2, 6, 12, 20, 30, ?", options: ["40", "42", "38", "44"], correct: 1, difficulty: 'medium' },
  { id: 21, question: "Quantos quadrados há em um tabuleiro de xadrez 8x8?", options: ["64", "204", "144", "324"], correct: 1, difficulty: 'medium' },
  { id: 22, question: "Se AMOR = 1234 e ROMA = 4321, quanto vale RAMO?", options: ["4123", "4132", "4213", "4231"], correct: 2, difficulty: 'medium' },
  { id: 23, question: "Complete: 1, 1, 2, 3, 5, 8, ?", options: ["11", "13", "15", "10"], correct: 1, difficulty: 'medium' },
  { id: 24, question: "Se você tem 6 fósforos, quantos triângulos equiláteros pode formar?", options: ["1", "2", "3", "4"], correct: 1, difficulty: 'medium' },

  // Questões Difíceis (25-35)
  { id: 25, question: "Complete: 2, 3, 5, 7, 11, 13, ?", options: ["15", "17", "19", "21"], correct: 1, difficulty: 'hard' },
  { id: 26, question: "Se ABCD = 1234, BCDA = 2341, então CDAB = ?", options: ["3412", "4123", "1423", "2314"], correct: 0, difficulty: 'hard' },
  { id: 27, question: "Quantas formas diferentes há de arranjar 4 pessoas em fila?", options: ["12", "16", "20", "24"], correct: 3, difficulty: 'hard' },
  { id: 28, question: "Complete a sequência: 1, 11, 21, 1211, 111221, ?", options: ["312211", "13112221", "31121211", "1113213211"], correct: 0, difficulty: 'hard' },
  { id: 29, question: "Se um caracol sobe 3m por dia e desce 2m por noite, em quantos dias sairá de um poço de 10m?", options: ["7", "8", "9", "10"], correct: 1, difficulty: 'hard' },
  { id: 30, question: "Complete: 1, 4, 27, 256, ?", options: ["625", "1024", "3125", "2187"], correct: 2, difficulty: 'hard' },
  { id: 31, question: "Quantos triângulos há na figura de uma estrela de 5 pontas?", options: ["5", "10", "15", "35"], correct: 3, difficulty: 'hard' },
  { id: 32, question: "Se A=1, B=2, C=3... qual palavra vale exatamente 100?", options: ["WORLD", "QUEEN", "TURKEY", "PYTHON"], correct: 2, difficulty: 'hard' },
  { id: 33, question: "Complete a matriz 3x3: [1,2,3][4,5,6][7,8,?]", options: ["9", "0", "1", "10"], correct: 0, difficulty: 'hard' },
  { id: 34, question: "Se 1=5, 2=25, 3=125, 4=625, então 5=?", options: ["3125", "1250", "1", "15625"], correct: 2, difficulty: 'hard' },
  { id: 35, question: "Quantos caminhos diferentes há de A para B em uma grade 3x3?", options: ["6", "20", "35", "70"], correct: 1, difficulty: 'hard' }
]

export default function IQTest() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [timeLeft, setTimeLeft] = useState(45 * 60) // 45 minutos
  const [testCompleted, setTestCompleted] = useState(false)
  const [showPayment, setShowPayment] = useState(false)
  const [paymentCompleted, setPaymentCompleted] = useState(false)
  const [testStarted, setTestStarted] = useState(false)

  useEffect(() => {
    if (testStarted && !testCompleted && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1)
      }, 1000)
      return () => clearInterval(timer)
    } else if (timeLeft === 0 && !testCompleted) {
      handleTestComplete()
    }
  }, [testStarted, testCompleted, timeLeft])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = answerIndex
    setAnswers(newAnswers)
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      handleTestComplete()
    }
  }

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleTestComplete = () => {
    setTestCompleted(true)
    setShowPayment(true)
  }

  const calculateScore = () => {
    let score = 0
    questions.forEach((question, index) => {
      if (answers[index] === question.correct) {
        if (question.difficulty === 'easy') score += 1
        else if (question.difficulty === 'medium') score += 2
        else score += 3
      }
    })
    return score
  }

  const getIQLevel = (score: number) => {
    if (score >= 65) return { level: "Genial", range: "140+", color: "from-purple-500 to-pink-500" }
    if (score >= 55) return { level: "Superior", range: "130-139", color: "from-blue-500 to-purple-500" }
    if (score >= 45) return { level: "Acima da Média", range: "115-129", color: "from-green-500 to-blue-500" }
    if (score >= 35) return { level: "Média", range: "85-114", color: "from-yellow-500 to-green-500" }
    if (score >= 25) return { level: "Abaixo da Média", range: "70-84", color: "from-orange-500 to-yellow-500" }
    return { level: "Baixo", range: "Abaixo de 70", color: "from-red-500 to-orange-500" }
  }

  const handlePayment = () => {
    // Simular processamento de pagamento
    setTimeout(() => {
      setPaymentCompleted(true)
      setShowPayment(false)
    }, 2000)
  }

  if (!testStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 pt-8">
            <div className="flex justify-center mb-4">
              <Brain className="w-16 h-16 text-blue-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
              Teste de QI Profissional
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Descubra seu nível de inteligência com nosso teste científico
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <Card className="border-2 border-blue-200 hover:border-blue-300 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-600" />
                  O que você vai descobrir
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Seu QI exato baseado em padrões científicos</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Classificação detalhada do seu nível</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Comparação com a população mundial</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Análise das suas habilidades cognitivas</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-purple-200 hover:border-purple-300 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-purple-600" />
                  Detalhes do Teste
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="font-medium">Questões:</span>
                  <span>35 perguntas</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Tempo limite:</span>
                  <span>45 minutos</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Dificuldade:</span>
                  <span>Progressiva</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Resultado:</span>
                  <span>Detalhado e preciso</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Pronto para descobrir seu QI?</h3>
              <p className="mb-6 opacity-90">
                Teste usado por milhares de pessoas. Resultado preciso e confiável.
              </p>
              <Button 
                onClick={() => setTestStarted(true)}
                size="lg"
                className="bg-white text-blue-600 hover:bg-gray-100 font-bold px-8 py-3 text-lg"
              >
                Iniciar Teste Agora
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (showPayment && !paymentCompleted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 p-4 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <Trophy className="w-12 h-12 text-yellow-500" />
            </div>
            <CardTitle className="text-2xl">Teste Concluído!</CardTitle>
            <CardDescription>
              Parabéns! Você completou todas as 35 questões.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg text-center">
              <p className="text-sm text-gray-600 mb-2">Seu resultado está pronto!</p>
              <p className="text-lg font-bold text-gray-800">
                Descubra seu QI por apenas
              </p>
              <p className="text-3xl font-bold text-green-600">R$ 3,00</p>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Resultado instantâneo</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Análise detalhada</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span>Comparação com população</span>
              </div>
            </div>

            <Button 
              onClick={handlePayment}
              className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-3"
              size="lg"
            >
              <CreditCard className="w-4 h-4 mr-2" />
              Pagar R$ 3,00 e Ver Resultado
            </Button>
            
            <p className="text-xs text-gray-500 text-center">
              Pagamento seguro • Resultado imediato • Satisfação garantida
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (testCompleted && paymentCompleted) {
    const score = calculateScore()
    const iqData = getIQLevel(score)
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-100 p-4">
        <div className="max-w-4xl mx-auto pt-8">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className={`w-20 h-20 rounded-full bg-gradient-to-r ${iqData.color} flex items-center justify-center`}>
                <Brain className="w-10 h-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold mb-2">Seu Resultado</h1>
            <p className="text-gray-600">Análise completa do seu desempenho</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="border-2 border-purple-200">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Nível de QI</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className={`text-6xl font-bold bg-gradient-to-r ${iqData.color} bg-clip-text text-transparent mb-2`}>
                  {iqData.level}
                </div>
                <p className="text-xl text-gray-600 mb-4">QI: {iqData.range}</p>
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  Pontuação: {score}/70
                </Badge>
              </CardContent>
            </Card>

            <Card className="border-2 border-blue-200">
              <CardHeader>
                <CardTitle>Análise Detalhada</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span>Questões Fáceis</span>
                    <span>{questions.slice(0, 12).filter((q, i) => answers[i] === q.correct).length}/12</span>
                  </div>
                  <Progress value={(questions.slice(0, 12).filter((q, i) => answers[i] === q.correct).length / 12) * 100} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span>Questões Médias</span>
                    <span>{questions.slice(12, 24).filter((q, i) => answers[i + 12] === q.correct).length}/12</span>
                  </div>
                  <Progress value={(questions.slice(12, 24).filter((q, i) => answers[i + 12] === q.correct).length / 12) * 100} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span>Questões Difíceis</span>
                    <span>{questions.slice(24, 35).filter((q, i) => answers[i + 24] === q.correct).length}/11</span>
                  </div>
                  <Progress value={(questions.slice(24, 35).filter((q, i) => answers[i + 24] === q.correct).length / 11) * 100} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
            <CardContent className="p-6 text-center">
              <h3 className="text-xl font-bold mb-2">Obrigado por fazer nosso teste!</h3>
              <p className="opacity-90 mb-4">
                Compartilhe com seus amigos e desafie-os a descobrir o QI deles também.
              </p>
              <Button 
                onClick={() => window.location.reload()}
                className="bg-white text-blue-600 hover:bg-gray-100 font-bold"
              >
                Fazer Novo Teste
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100
  const currentQ = questions[currentQuestion]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2">
              <Brain className="w-6 h-6 text-blue-600" />
              <span className="font-bold text-lg">Teste de QI</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-500" />
                <span className="font-mono text-lg">{formatTime(timeLeft)}</span>
              </div>
              <Badge variant="outline">
                {currentQuestion + 1} / {questions.length}
              </Badge>
            </div>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question Card */}
        <Card className="shadow-lg border-2 border-blue-200">
          <CardHeader>
            <div className="flex justify-between items-start">
              <CardTitle className="text-xl">
                Questão {currentQuestion + 1}
              </CardTitle>
              <Badge 
                variant={currentQ.difficulty === 'easy' ? 'secondary' : currentQ.difficulty === 'medium' ? 'default' : 'destructive'}
              >
                {currentQ.difficulty === 'easy' ? 'Fácil' : currentQ.difficulty === 'medium' ? 'Médio' : 'Difícil'}
              </Badge>
            </div>
            <CardDescription className="text-lg font-medium text-gray-800 mt-4">
              {currentQ.question}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 mb-6">
              {currentQ.options.map((option, index) => (
                <Button
                  key={index}
                  variant={answers[currentQuestion] === index ? "default" : "outline"}
                  className={`p-4 h-auto text-left justify-start text-wrap ${
                    answers[currentQuestion] === index 
                      ? 'bg-blue-600 hover:bg-blue-700 text-white' 
                      : 'hover:bg-blue-50'
                  }`}
                  onClick={() => handleAnswer(index)}
                >
                  <span className="font-bold mr-3">{String.fromCharCode(65 + index)})</span>
                  {option}
                </Button>
              ))}
            </div>

            <div className="flex justify-between">
              <Button 
                variant="outline" 
                onClick={prevQuestion}
                disabled={currentQuestion === 0}
              >
                Anterior
              </Button>
              <Button 
                onClick={nextQuestion}
                disabled={answers[currentQuestion] === undefined}
                className="bg-blue-600 hover:bg-blue-700"
              >
                {currentQuestion === questions.length - 1 ? 'Finalizar' : 'Próxima'}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Question Navigator */}
        <Card className="mt-6 shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg">Navegação das Questões</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2">
              {questions.map((_, index) => (
                <Button
                  key={index}
                  variant={index === currentQuestion ? "default" : answers[index] !== undefined ? "secondary" : "outline"}
                  size="sm"
                  onClick={() => setCurrentQuestion(index)}
                  className={`w-full ${
                    index === currentQuestion 
                      ? 'bg-blue-600 hover:bg-blue-700' 
                      : answers[index] !== undefined 
                        ? 'bg-green-100 hover:bg-green-200 text-green-800' 
                        : ''
                  }`}
                >
                  {index + 1}
                </Button>
              ))}
            </div>
            <div className="flex justify-center gap-4 mt-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-600 rounded"></div>
                <span>Atual</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-100 border border-green-300 rounded"></div>
                <span>Respondida</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border border-gray-300 rounded"></div>
                <span>Não respondida</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}