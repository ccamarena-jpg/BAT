
import { GoogleGenAI } from "@google/genai";
import { MaterialItem, POSAudit } from "../types";

// Always initialize GoogleGenAI with the apiKey property from process.env.API_KEY
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeMaterialImage = async (base64Image: string, materialType: string): Promise<string> => {
  try {
    const ai = getAI();
    const prompt = `Analiza esta fotografía de un material de comunicación en punto de venta (P.O.P.) de tipo ${materialType}. 
    Evalúa lo siguiente:
    1. ¿Es claramente visible para el consumidor?
    2. ¿Está en buen estado físico (no arrugado, no roto)?
    3. ¿Se identifica claramente la marca?
    4. ¿Hay otros materiales de la competencia obstruyéndolo?
    Responde de forma concisa en español (máximo 300 caracteres).`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { inlineData: { mimeType: 'image/jpeg', data: base64Image.split(',')[1] || base64Image } },
          { text: prompt }
        ]
      }
    });

    return response.text || "No se pudo realizar el análisis automático.";
  } catch (error) {
    console.error("Error analyzing image with Gemini:", error);
    return "Error en el análisis de IA.";
  }
};

export const generateAuditSummary = async (audit: POSAudit): Promise<string> => {
  try {
    const ai = getAI();
    const itemsSummary = audit.items.map(i => `- ${i.type}: ${i.condition}`).join('\n');
    
    const oosSummary = audit.oosItems.length > 0 
      ? `Quiebres: ${audit.oosItems.map(sku => sku.skuName).join(', ')}`
      : 'Sin quiebres.';
      
    const checklistSummary = audit.checklist?.map(c => 
      `- ${c.itemName}: ${c.hasMaterial ? 'Presente' : 'Ausente (Motivo: ' + c.reason + ')'}`
    ).join('\n');

    const prompt = `Genera un resumen ejecutivo de auditoría comercial.
    Tienda: ${audit.storeName}
    Auditor: ${audit.auditorName}
    
    Cumplimiento de Materiales (Checklist):
    ${checklistSummary}
    
    Hallazgos de Stock:
    ${oosSummary}
    
    Analiza brevemente el nivel de ejecución y recomienda acciones de reposición si hay materiales ausentes.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt
    });

    return response.text || "Resumen no disponible.";
  } catch (error) {
    console.error("Error generating summary:", error);
    return "Error generando el resumen ejecutivo.";
  }
};
