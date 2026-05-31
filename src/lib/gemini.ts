import { GoogleGenAI } from '@google/genai';

let ai: GoogleGenAI | null = null;

export function getGemini() {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      ai = new GoogleGenAI({ apiKey });
    }
  }
  return ai;
}

export async function analyzeSuspiciousImage(imageBase64: string): Promise<{ isSuspicious: boolean, description: string }> {
  const ai = getGemini();
  if (!ai) return { isSuspicious: false, description: "API Key Gemini tidak ditemukan. Harap atur di pengaturan." };

  try {
    const match = imageBase64.match(/^data:(image\/\w+);base64,/);
    const mimeType = match ? match[1] : 'image/jpeg';
    const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, '');

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        {
          role: 'user',
          parts: [
            { text: "Anda adalah sistem deteksi keamanan Pos Kamling. Analisis frame dari kamera CCTV berikut. Tugas Anda adalah menentukan apakah ada aktivitas atau objek yang MENCURIGAKAN (seperti orang asing/maling, senjata, api, aktivitas tidak wajar). Jika ada orang yang terlihat normal berjalan, itu mungkin aman, tapi pertimbangkan konteks malam hari. Jika Anda melihat sesuatu yang mencurigakan, mulailah jawaban Anda dengan kata 'ANCAMAN:'. Jika semuanya tampak aman, mulailah dengan kata 'AMAN:'. Setelah kata kunci tersebut, berikan deskripsi singkat (maksimal 2 kalimat)." },
            {
               inlineData: {
                 data: base64Data,
                 mimeType: mimeType
               }
            }
          ]
        }
      ]
    });
    
    const text = response.text || "";
    const isSuspicious = text.toUpperCase().startsWith('ANCAMAN:');
    
    return {
      isSuspicious,
      description: text.replace(/^(ANCAMAN|AMAN):\s*/i, '').trim()
    };
  } catch (error) {
    console.error("Gemini Error:", error);
    return { isSuspicious: false, description: "Terjadi kesalahan saat menghubungi API AI." };
  }
}
