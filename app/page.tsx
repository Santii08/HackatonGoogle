"use client"

import { useState, useCallback } from "react"
import { Header } from "@/components/header"
import { SymptomInput } from "@/components/symptom-input"
import { PatientProfile, Patient } from "@/components/patient-profile"
import { AnalysisResult, AnalysisResponse } from "@/components/analysis-result"
import { Brain, Sparkles } from "lucide-react"

// Perfil de paciente predeterminado
const defaultPatient: Patient = {
  id: "1",
  name: "John Smith",
  age: 65,
  condition: "Fibrilación auricular",
  medications: ["Warfarina"],
}

// Simulación de respuesta de IA basada en síntomas y perfil del paciente
function simulateAIResponse(symptoms: string, patient: Patient): AnalysisResponse {
  const lowerSymptoms = symptoms.toLowerCase()
  
  // Verificar palabras clave relacionadas con dolor de cabeza
  if (lowerSymptoms.includes("headache") || lowerSymptoms.includes("dolor de cabeza") || lowerSymptoms.includes("cabeza") || lowerSymptoms.includes("migraña") || lowerSymptoms.includes("cefalea")) {
    // Advertencia especial para pacientes con anticoagulantes
    if (patient.medications.some(med => ["Warfarina", "Aspirina"].includes(med))) {
      return {
        urgency: "medium",
        possibleCause: "El dolor de cabeza podría estar relacionado con causas comunes como tensión, estrés, deshidratación o cambios en los patrones de sueño. Sin embargo, debido a la condición del paciente y sus medicamentos actuales, debe evaluarse cuidadosamente para descartar cualquier complicación.",
        medicationWarning: `NO tome ibuprofeno, naproxeno ni aspirina adicional. Estos medicamentos pueden aumentar significativamente el riesgo de sangrado cuando se combinan con ${patient.medications.includes("Warfarina") ? "warfarina" : "aspirina"} y pueden causar complicaciones graves.`,
        recommendation: "Use acetaminofén (paracetamol) como alternativa segura si lo prescribe su médico. Descanse en una habitación tranquila y oscura y manténgase hidratado. Si el dolor de cabeza es severo, repentino o está acompañado de confusión, cambios en la visión o debilidad, busque atención médica de inmediato.",
      }
    }
    
    return {
      urgency: "low",
      possibleCause: "El dolor de cabeza probablemente se debe a causas comunes como tensión, estrés, falta de sueño o deshidratación. La mayoría de los dolores de cabeza se resuelven solos con descanso e hidratación.",
      medicationWarning: "Los analgésicos de venta libre como acetaminofén o ibuprofeno pueden ayudar. Sin embargo, siempre consulte con su proveedor de atención médica para asegurarse de que no interactúen con sus medicamentos actuales.",
      recommendation: "Descanse adecuadamente, manténgase hidratado y pruebe técnicas de relajación. Si el dolor de cabeza persiste por más de 48 horas o se vuelve severo, consulte a un profesional de la salud.",
    }
  }
  
  // Verificar palabras clave relacionadas con mareos
  if (lowerSymptoms.includes("mareo") || lowerSymptoms.includes("mareado") || lowerSymptoms.includes("vértigo") || lowerSymptoms.includes("dizzy") || lowerSymptoms.includes("dizziness")) {
    return {
      urgency: patient.condition === "Fibrilación auricular" ? "high" : "medium",
      possibleCause: patient.condition === "Fibrilación auricular" 
        ? "Los mareos en pacientes con fibrilación auricular podrían indicar cambios en el ritmo cardíaco, fluctuaciones en la presión arterial o efectos de los medicamentos. Este síntoma requiere una evaluación cuidadosa."
        : "Los mareos pueden ser causados por deshidratación, cambios bruscos de posición, problemas del oído interno o efectos secundarios de medicamentos. En pacientes con su condición, también deben considerarse los cambios en la presión arterial.",
      medicationWarning: `Sus medicamentos actuales (${patient.medications.join(", ")}) pueden afectar la presión arterial o la frecuencia cardíaca. No deje de tomar sus medicamentos sin consultar a su médico.`,
      recommendation: "Siéntese o acuéstese inmediatamente cuando sienta mareos. Evite los cambios bruscos de posición. Si los mareos van acompañados de dolor en el pecho, dificultad para respirar o desmayos, busque atención de emergencia de inmediato.",
    }
  }
  
  // Verificar síntomas relacionados con el pecho
  if (lowerSymptoms.includes("pecho") || lowerSymptoms.includes("corazón") || lowerSymptoms.includes("palpitaciones") || lowerSymptoms.includes("chest") || lowerSymptoms.includes("heart")) {
    return {
      urgency: "high",
      possibleCause: "La molestia en el pecho o las palpitaciones pueden tener varias causas, desde ansiedad hasta problemas cardíacos. Dado su historial médico, este síntoma requiere una evaluación médica inmediata para asegurar que no esté relacionado con su condición cardíaca.",
      medicationWarning: `Continúe tomando sus medicamentos recetados (${patient.medications.join(", ")}) según las indicaciones, a menos que un proveedor de atención médica le indique lo contrario. No tome ningún medicamento nuevo sin orientación médica.`,
      recommendation: "Si experimenta dolor severo en el pecho, presión o dolor que se irradia al brazo/mandíbula, dificultad para respirar o sudoración, llame a los servicios de emergencia inmediatamente. Para síntomas leves, contacte a su médico hoy para una evaluación.",
    }
  }
  
  // Verificar síntomas relacionados con fatiga
  if (lowerSymptoms.includes("cansado") || lowerSymptoms.includes("cansancio") || lowerSymptoms.includes("fatiga") || lowerSymptoms.includes("agotado") || lowerSymptoms.includes("débil") || lowerSymptoms.includes("tired") || lowerSymptoms.includes("fatigue")) {
    return {
      urgency: "low",
      possibleCause: `La fatiga puede resultar de muchos factores incluyendo mal sueño, estrés, efectos secundarios de medicamentos o su condición subyacente (${patient.condition}). Es importante monitorear si este es un síntoma nuevo o que empeora.`,
      medicationWarning: `Algunos de sus medicamentos (${patient.medications.join(", ")}) pueden contribuir a la fatiga como efecto secundario. Sin embargo, no deje de tomar ni ajuste sus medicamentos sin consultar a su médico.`,
      recommendation: "Priorice el sueño adecuado (7-9 horas), mantenga actividad física regular según su tolerancia y asegure una nutrición adecuada. Si la fatiga persiste por más de 2 semanas o impacta significativamente las actividades diarias, programe una cita con su proveedor de atención médica.",
    }
  }
  
  // Respuesta predeterminada para otros síntomas
  return {
    urgency: "low",
    possibleCause: `Basándose en su descripción e historial médico (${patient.condition}), este síntoma puede tener varias causas. Aunque probablemente no sea una emergencia, es importante monitorear sus síntomas y anotar cualquier cambio.`,
    medicationWarning: `Siempre considere las posibles interacciones con sus medicamentos actuales (${patient.medications.join(", ")}). Evite tomar cualquier medicamento nuevo de venta libre sin consultar primero a su proveedor de atención médica o farmacéutico.`,
    recommendation: "Monitoree sus síntomas durante las próximas 24-48 horas. Lleve un registro de cuándo ocurren los síntomas y cualquier factor que los empeore o mejore. Si los síntomas persisten o empeoran, programe una cita con su proveedor de atención médica para una evaluación adecuada.",
  }
}

export default function Home() {
  const [patient, setPatient] = useState<Patient>(defaultPatient)
  const [analysisResult, setAnalysisResult] = useState<AnalysisResponse | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handlePatientUpdate = useCallback((updatedPatient: Patient) => {
    setPatient(updatedPatient)
    setAnalysisResult(null)
  }, [])

  const handleAnalyze = useCallback(async (symptoms: string) => {
    setIsAnalyzing(true)
    setAnalysisResult(null)
    
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const result = simulateAIResponse(symptoms, patient)
    setAnalysisResult(result)
    setIsAnalyzing(false)
  }, [patient])

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative border-b bg-gradient-to-b from-primary/5 via-background to-background">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-6xl px-6 py-12 sm:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Análisis Inteligente de Síntomas</span>
            </div>
            <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Tu Asistente de Salud
              <span className="mt-2 block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Personalizado con IA
              </span>
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-pretty text-base text-muted-foreground sm:text-lg">
              Describe tus síntomas y recibe orientación médica adaptada a tu perfil de salud y medicamentos actuales.
            </p>
          </div>
        </div>
      </section>
      
      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Sidebar - Patient Profile */}
          <aside className="lg:col-span-1">
            <div className="sticky top-28">
              <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                <span className="h-px flex-1 bg-border" />
                Tu Perfil
                <span className="h-px flex-1 bg-border" />
              </h3>
              <PatientProfile 
                patient={patient} 
                isSelected={true} 
                onPatientUpdate={handlePatientUpdate}
              />
            </div>
          </aside>
          
          {/* Main Content Area */}
          <div className="space-y-8 lg:col-span-2">
            <SymptomInput
              onAnalyze={handleAnalyze}
              isAnalyzing={isAnalyzing}
            />
            
            {/* Loading State */}
            {isAnalyzing && (
              <div className="animate-pulse overflow-hidden rounded-2xl border bg-card p-10 shadow-xl">
                <div className="flex flex-col items-center justify-center text-center">
                  <div className="relative mb-6">
                    <div className="absolute -inset-4 rounded-full bg-primary/20 blur-xl" />
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/80">
                      <Brain className="h-10 w-10 animate-pulse text-primary-foreground" />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-foreground">Analizando síntomas...</h3>
                  <p className="mt-2 text-muted-foreground">
                    Procesando tu información médica
                  </p>
                  <div className="mt-6 flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:-0.3s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:-0.15s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-primary" />
                  </div>
                </div>
              </div>
            )}
            
            {/* Results */}
            {analysisResult && !isAnalyzing && (
              <AnalysisResult result={analysisResult} />
            )}
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="mt-16 border-t bg-muted/30">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Brain className="h-5 w-5 text-primary" />
              </div>
              <span className="font-semibold text-foreground">Asistente de Salud IA</span>
            </div>
            <p className="max-w-md text-xs text-muted-foreground">
              Este servicio es solo para fines informativos. No proporciona consejos médicos, diagnósticos ni tratamientos. Siempre consulte a profesionales de la salud calificados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
