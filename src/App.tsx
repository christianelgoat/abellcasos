import React, { useState, useRef } from 'react';
import { Award, Briefcase, BarChart3, ChevronRight, CheckCircle2, XCircle, Grid } from 'lucide-react';
import { CASE_1 } from './data/case1';
import { CASE_2 } from './data/case2';
import { CASE_3 } from './data/case3';

const CASES = [CASE_1, CASE_2, CASE_3];

export default function App() {
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'case' | 'quiz'>('case');
  
  // Lógica Step-by-Step
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isVerified, setIsVerified] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const successAudioRef = useRef<HTMLAudioElement | null>(null);
  const failureAudioRef = useRef<HTMLAudioElement | null>(null);

  React.useEffect(() => {
    successAudioRef.current = new Audio('https://www.myinstants.com/media/sounds/ding-sound-effect_2.mp3');
    failureAudioRef.current = new Audio('https://www.myinstants.com/media/sounds/wrong-buzzer.mp3');
  }, []);

  const activeCase = CASES[activeCaseIndex];
  const questionData = activeCase.questions[currentQuestion];

  const handleSelectCase = (index: number) => {
    setActiveCaseIndex(index);
    setActiveTab('case');
    resetQuiz();
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setIsVerified(false);
    setScore(0);
    setQuizFinished(false);
  };

  const handleVerify = () => {
    if (selectedOption === null || isVerified) return;
    
    setIsVerified(true);
    if (selectedOption === questionData.a) {
      setScore(s => s + 1);
      successAudioRef.current?.play().catch(() => {});
    } else {
      failureAudioRef.current?.play().catch(() => {});
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion < activeCase.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedOption(null);
      setIsVerified(false);
    } else {
      setQuizFinished(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-900 flex flex-col">
      {/* Header */}
      <header className="bg-[#A51C30] text-white shadow-xl sticky top-0 z-50">
        <div className="w-full max-w-[1600px] mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <Award className="h-10 w-10 text-[#D4AF37]" />
            <div>
              <h1 className="text-2xl font-bold tracking-widest uppercase">
                Élite Stratégique <span className="text-xs ml-2 text-red-200">HBS/MIT Framework</span>
              </h1>
            </div>
          </div>

          <div className="flex bg-[#8b1527] rounded-sm p-1 shadow-inner">
            <button 
              onClick={() => setActiveTab('case')}
              className={`px-4 py-2 font-semibold text-sm transition-all flex items-center ${activeTab === 'case' ? 'bg-[#D4AF37] text-white shadow' : 'text-gray-300 hover:text-white'}`}
            >
              <Briefcase className="mr-2 h-4 w-4"/> Lectura del Caso
            </button>
            <button 
              onClick={() => { setActiveTab('quiz'); if(quizFinished) resetQuiz(); }}
              className={`px-4 py-2 font-semibold text-sm transition-all flex items-center ${activeTab === 'quiz' ? 'bg-[#111827] text-[#D4AF37] shadow' : 'text-gray-300 hover:text-white'}`}
            >
              <BarChart3 className="mr-2 h-4 w-4"/> Evaluación Dinámica
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow w-full max-w-[1600px] mx-auto px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Selector de Casos */}
        <div className="mb-10 flex flex-wrap justify-center gap-4">
          <div className="flex items-center text-gray-500 uppercase tracking-widest font-bold text-sm mr-4">
            <Grid className="mr-2 h-5 w-5"/> Seleccionar Caso:
          </div>
          {CASES.map((c, i) => (
            <button 
              key={c.id}
              onClick={() => handleSelectCase(i)}
              className={`px-6 py-3 font-bold border-b-4 uppercase text-sm tracking-wide transition-colors ${
                activeCaseIndex === i 
                  ? 'border-[#A51C30] text-[#A51C30] bg-white shadow-sm' 
                  : 'border-transparent text-gray-400 hover:text-gray-800 hover:border-gray-300'
              }`}
            >
              {c.shortTitle}
            </button>
          ))}
        </div>

        <div className="text-center mb-8">
          <h2 className="text-4xl font-extrabold text-[#A51C30] tracking-tight">{activeCase.title}</h2>
        </div>

        <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-200 min-h-[600px] w-full">
          
          {/* TAB: LEYENDO CASO */}
          {activeTab === 'case' && (
            <div className="p-8 lg:p-12 animate-fade-in">
              {activeCase.content}
              <div className="mt-12 flex justify-end pb-4 border-b-4 border-[#A51C30]">
                <button 
                  onClick={() => {
                    setActiveTab('quiz');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-[#111827] text-white px-8 py-4 rounded font-bold tracking-wider hover:bg-[#D4AF37] transition-colors flex items-center shadow-lg"
                >
                  EJECUTAR EVALUACIÓN ESTRATÉGICA <ChevronRight className="ml-2 h-5 w-5"/>
                </button>
              </div>
            </div>
          )}

          {/* TAB: EVALUACIÓN PASO A PASO */}
          {activeTab === 'quiz' && (
            <div className="p-8 lg:p-12 bg-gray-50 h-full min-h-[600px] flex flex-col items-center justify-center">
              
              {!quizFinished ? (
                <div className="w-full max-w-4xl animate-fade-in relative">
                  
                  {/* Progress Indicator */}
                  <div className="flex gap-1 mb-8 flex-wrap justify-center">
                    {activeCase.questions.map((_, idx) => (
                      <div key={idx} className={`h-2 w-6 rounded-full transition-colors ${
                        idx === currentQuestion ? 'bg-[#A51C30]' : 
                        idx < currentQuestion ? 'bg-[#D4AF37]' : 'bg-gray-300'
                      }`}/>
                    ))}
                  </div>

                  <div className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-[#111827]">
                    <div className="flex justify-between items-center mb-4">
                      <div className="text-[#D4AF37] font-bold uppercase tracking-widest text-sm">
                        Q{currentQuestion + 1} de {activeCase.questions.length} — Análisis de Contingencia
                      </div>
                      <div className="text-[#A51C30] font-bold bg-[#A51C30]/10 px-3 py-1 rounded">Score: {score}</div>
                    </div>
                    
                    <h4 className="text-xl font-serif font-bold text-gray-900 mb-8 leading-relaxed">
                      {questionData.q}
                    </h4>

                    <div className="space-y-4">
                      {questionData.options.map((opt, oIdx) => {
                        const isSelected = selectedOption === oIdx;
                        const isCorrectOption = questionData.a === oIdx;
                        
                        // Determinar clases dependiendo del estado de verificación
                        let btnClasses = "w-full text-left p-5 rounded border-2 transition-all flex items-start ";
                        
                        if (!isVerified) {
                          btnClasses += isSelected 
                            ? "border-[#A51C30] bg-[#A51C30]/5 shadow-md" 
                            : "border-gray-200 hover:border-[#D4AF37] hover:bg-gray-50";
                        } else {
                          // Ya se verificó la respuesta
                          if (isCorrectOption) {
                            btnClasses += "border-green-500 bg-green-50 text-green-900 font-bold shadow-md";
                          } else if (isSelected && !isCorrectOption) {
                            btnClasses += "border-red-500 bg-red-50 text-red-900 opacity-80";
                          } else {
                            btnClasses += "border-gray-100 bg-gray-50 opacity-40";
                          }
                        }

                        return (
                          <button
                            key={oIdx}
                            disabled={isVerified}
                            onClick={() => setSelectedOption(oIdx)}
                            className={btnClasses}
                          >
                            <span className="shrink-0 font-bold mr-4 text-gray-400 font-mono">
                              {String.fromCharCode(65 + oIdx)}.
                            </span>
                            <span className="text-lg">
                              {opt}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Feedback Inmediato */}
                    {isVerified && (
                      <div className={`mt-8 p-6 rounded-lg font-bold border-l-4 shadow-inner flex items-start ${
                        selectedOption === questionData.a 
                          ? 'bg-green-100 text-green-900 border-green-600' 
                          : 'bg-red-100 text-red-900 border-red-600'
                      }`}>
                        <div className="mr-4 mt-1">
                          {selectedOption === questionData.a ? <CheckCircle2 className="h-8 w-8 text-green-600"/> : <XCircle className="h-8 w-8 text-[#A51C30]"/>}
                        </div>
                        <div>
                          <div className="text-xl mb-2">
                            {selectedOption === questionData.a ? '¡RESOLUCIÓN ACERTADA!' : 'ERROR CRÍTICO ESTRATÉGICO'}
                          </div>
                          {! (selectedOption === questionData.a) && (
                            <div className="text-sm font-medium bg-white/60 p-3 rounded mt-2 text-gray-800">
                              <span className="font-extrabold text-[#A51C30] uppercase">La directiva correcta era:</span><br/>
                              {questionData.options[questionData.a]}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-8 flex justify-end pb-12">
                    {!isVerified ? (
                      <button 
                        onClick={handleVerify}
                        disabled={selectedOption === null}
                        className="px-10 py-4 bg-[#A51C30] text-white font-bold rounded shadow-lg hover:bg-red-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all uppercase tracking-widest flex items-center"
                      >
                        Enviar al Directorio 
                      </button>
                    ) : (
                      <button 
                        onClick={handleNextQuestion}
                        className="px-10 py-4 bg-[#111827] text-[#D4AF37] font-bold rounded shadow-lg hover:bg-black transition-all uppercase tracking-widest flex items-center animate-pulse"
                      >
                        {currentQuestion === activeCase.questions.length - 1 ? 'Firmar Auditoria Final' : 'Siguiente Fase'} <ChevronRight className="ml-2 h-6 w-6"/>
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                // Pantalla de Resultados Finales
                <div className="w-full max-w-4xl text-center animate-fade-in pb-12">
                  <div className="mb-8">
                    <Award className={`h-24 w-24 mx-auto ${score >= 12 ? 'text-green-600' : 'text-[#A51C30]'}`} />
                  </div>
                  <h3 className={`text-5xl font-extrabold mb-6 ${score >= 12 ? 'text-green-800' : 'text-[#A51C30]'}`}>
                    {score >= 12 ? 'ESTRATEGIA APROBADA' : 'BANCARROTA INMINENTE'}
                  </h3>
                  <div className="bg-white p-8 rounded-xl shadow-xl border-t-8 border-[#111827] inline-block mb-10 min-w-[300px]">
                    <p className="text-gray-500 uppercase tracking-widest font-bold text-sm mb-2">Score Final del Consejo:</p>
                    <p className="text-6xl font-black text-[#111827]">
                      {score} <span className="text-3xl text-gray-400">/ {activeCase.questions.length}</span>
                    </p>
                  </div>
                  
                  <div className="mt-6">
                    <button 
                      onClick={resetQuiz}
                      className="px-10 py-5 bg-[#D4AF37] text-[#111827] font-extrabold text-xl rounded-lg shadow-2xl hover:bg-yellow-500 transition-all uppercase tracking-wider"
                    >
                      Realizar Nueva Auditoría
                    </button>
                  </div>
                </div>
              )}

            </div>
          )}
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 py-6 text-center text-xs font-semibold text-gray-400 uppercase tracking-widest mt-auto">
        &copy; {new Date().getFullYear()} Simulator — Harvard Business School Strategy Module
      </footer>
    </div>
  );
}
