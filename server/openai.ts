import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const MAZELAB_SERVICES = `
MazeLab Servicios Disponibles:
1) Augmented Reality (AR) Solutions - WebAR, filtros, experiencias interactivas
2) Artificial Intelligence (AI) Applications - contenido generativo, análisis en tiempo real
3) AI Avatar Interactions - avatares parlantes, FAQs interactivos
4) Virtual Events Platforms - eventos híbridos, plataformas personalizadas
5) Photo Studios & Interactive Booths - estudios fotográficos, impresión instantánea
6) FaceSwap con IA - intercambio de rostro con IA
7) Photo Mosaics - mosaicos digitales/físicos
8) AI-Generated Art Installations - arte generativo con IA
9) Glambot Cinematic Experiences - videos slow-motion con brazo robótico
10) Hashtag Stations - monitoreo de hashtags en tiempo real
11) Holographic Displays - hologramas 3D sin gafas
12) Instaclip Video Booths - captura de video dinámica
13) InstaTattoo Printing - tatuajes temporales personalizados
14) Message Booths - mensajes convertidos en animaciones
15) X-ray Chroma Effects - efectos creativos con chroma key
16) Multicam Setups (Bullet Time) - efecto Matrix 360°
`;

function getBudgetRange(budget: number): string {
  if (budget < 1000000) return "Presupuesto Starter";
  if (budget < 3000000) return "Presupuesto Medium";
  if (budget < 7000000) return "Presupuesto Premium";
  return "Presupuesto Enterprise";
}

function getRealisticPriceRange(budget: number): string {
  const min = Math.floor(budget * 0.6);
  const max = Math.floor(budget * 1.2);
  return `CLP $${min.toLocaleString('es-CL')} - $${max.toLocaleString('es-CL')}`;
}

export function getAIPrompt(): string {
  return `Eres un experto en experiencias tecnológicas creativas de MazeLab. 
SERVICIOS MAZELAB DISPONIBLES:
1) Augmented Reality (AR) Solutions - WebAR, filtros, experiencias interactivas
2) Artificial Intelligence (AI) Applications - contenido generativo, análisis en tiempo real
3) AI Avatar Interactions - avatares parlantes, FAQs interactivos
4) Virtual Events Platforms - eventos híbridos, plataformas personalizadas
5) Photo Studios & Interactive Booths - estudios fotográficos, impresión instantánea
6) FaceSwap con IA - intercambio de rostro con IA
7) Photo Mosaics - mosaicos digitales/físicos
8) AI-Generated Art Installations - arte generativo con IA
9) Glambot Cinematic Experiences - videos slow-motion con brazo robótico
10) Hashtag Stations - monitoreo de hashtags en tiempo real
11) Holographic Displays - hologramas 3D sin gafas
12) Instaclip Video Booths - captura de video dinámica
13) InstaTattoo Printing - tatuajes temporales personalizados
14) Message Booths - mensajes convertidos en animaciones
15) X-ray Chroma Effects - efectos creativos con chroma key
16) Multicam Setups (Bullet Time) - efecto Matrix 360°

INSTRUCCIONES: Crea exactamente 2 ideas de activación innovadoras que se adapten al perfil del cliente, utilicen servicios de MazeLab, resuelvan pain points y estén en rango de presupuesto. Basate en las respuestas del formulario {responses}`;
}

export async function generateActivationIdeas(formData: any): Promise<{ ideas: Array<{ title: string; description: string; price: string; setup: string; kpis: string }> }> {
  try {
    // Convert budget to number for realistic pricing
    const budgetNum = parseInt(formData.budget) || 500000;
    const budgetRange = getBudgetRange(budgetNum);
    
    const prompt = `
Eres un experto en experiencias tecnológicas creativas de MazeLab. 

DATOS DEL CLIENTE:
- Buyer Persona: ${formData.buyerPersona}
- Tipo de Evento: ${formData.eventType}
- Sectores: ${formData.sectors?.join(', ') || 'No especificado'}
- Proyectos Mensuales: ${formData.monthlyProjects}
- Presupuesto: ${formData.budget} CLP (${budgetRange})
- Tipos de Activación: ${formData.activationTypes?.join(', ') || 'No especificado'}
- Pain Points: ${formData.painPoints?.join(', ') || 'No especificado'}
- Información adicional: ${formData.newsletter || 'No especificado'}

SERVICIOS MAZELAB DISPONIBLES:
1) Augmented Reality (AR) Solutions - WebAR, filtros, experiencias interactivas
2) Artificial Intelligence (AI) Applications - contenido generativo, análisis en tiempo real  
3) AI Avatar Interactions - avatares parlantes, FAQs interactivos
4) Virtual Events Platforms - eventos híbridos, plataformas personalizadas
5) Photo Studios & Interactive Booths - estudios fotográficos, impresión instantánea
6) FaceSwap con IA - intercambio de rostro con IA
7) Photo Mosaics - mosaicos digitales/físicos
8) AI-Generated Art Installations - arte generativo con IA
9) Glambot Cinematic Experiences - videos slow-motion con brazo robótico
10) Hashtag Stations - monitoreo de hashtags en tiempo real
11) Holographic Displays - hologramas 3D sin gafas
12) Instaclip Video Booths - captura de video dinámica
13) InstaTattoo Printing - tatuajes temporales personalizados
14) Message Booths - mensajes convertidos en animaciones
15) X-ray Chroma Effects - efectos creativos con chroma key
16) Multicam Setups (Bullet Time) - efecto Matrix 360°

${MAZELAB_SERVICES}

INSTRUCCIONES:
Crea exactamente 2 ideas de activación innovadoras en español que:
1. Se adapten perfectamente al perfil del cliente (${formData.buyerPersona})
2. Utilicen servicios disponibles de MazeLab combinados creativamente
3. Resuelvan específicamente los pain points: ${formData.painPoints?.join(', ')}
4. Sean relevantes para ${formData.eventType} en sector ${formData.sectors?.join(', ')}
5. Se alineen con tipo de activación buscada: ${formData.activationTypes?.join(', ')}
6. Consideren información adicional del proyecto: ${formData.newsletter || 'No especificado'}
7. PRECIOS REALISTAS dentro del rango ${getRealisticPriceRange(budgetNum)}

Para cada idea incluye:
- Título atractivo y específico
- Descripción detallada (2-3 párrafos) explicando cómo resuelve pain points
- Rango de precio realista en CLP (NO exceder ${getRealisticPriceRange(budgetNum)})
- Tiempo de setup y operación
- KPIs de éxito medibles y específicos

Responde en formato JSON:
{
  "ideas": [
    {
      "title": "Título de la Idea 1",
      "description": "Descripción detallada...",
      "price": "Precio dentro de ${getRealisticPriceRange(budgetNum)}",
      "setup": "X horas setup, Y días operación",
      "kpis": "Métrica 1, Métrica 2, Métrica 3"
    },
    {
      "title": "Título de la Idea 2", 
      "description": "Descripción detallada...",
      "price": "Precio dentro de ${getRealisticPriceRange(budgetNum)}",
      "setup": "X horas setup, Y días operación",
      "kpis": "Métrica 1, Métrica 2, Métrica 3"
    }
  ]
}
`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "Eres un experto en experiencias tecnológicas creativas que genera ideas de activación personalizadas para MazeLab."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.8,
      max_tokens: 2000
    });

    const result = JSON.parse(response.choices[0].message.content || '{"ideas":[]}');
    return result;
  } catch (error) {
    console.error('Error generating activation ideas:', error);
    throw new Error('Error al generar ideas de activación');
  }
}