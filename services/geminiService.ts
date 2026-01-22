
import { GoogleGenAI, Modality, GenerateContentResponse } from "@google/genai";
import { decodeBase64, decodeAudioData, audioBufferToWav } from "../utils/audioUtils";

const API_KEY = process.env.API_KEY || "";

/**
 * 深度声纹特征提取 (Forensic Acoustic Analysis)
 */
async function extractAcousticFingerprint(ai: any, base64: string, mimeType: string): Promise<{ description: string, suggestedVoice: string }> {
  const analysisResponse: GenerateContentResponse = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: mimeType,
            data: base64,
          },
        },
        {
          text: `你是一位世界级的声学专家和配音导演。请对这段音频中的人声进行“法医级”声纹分析。
          
          请分析以下维度并给出极其详细的描述：
          1. 【音色指纹】：声带振动的质感（沙哑、平滑、清脆、浑厚）、基频特征、谐音丰富度。
          2. 【生理特征】：推断其性别、年龄段、呼吸深度、共鸣位置（胸腔、口腔、鼻腔）。
          3. 【语言习惯】：语速的动态变化规律、停顿的逻辑习惯、重音的分布偏好。
          4. 【情感与语气】：说话时的情绪基调、习惯性的语气词处理。

          最后，请基于以下可选音色（Kore, Puck, Charon, Fenrir, Zephyr）中，选择一个最接近该参考音色基础特征的名称。
          
          输出格式：
          分析报告：[你的详细描述]
          基础音色建议：[仅返回一个音色名称]`
        }
      ],
    },
  });

  const text = analysisResponse.text || "";
  const suggestedVoice = ["Kore", "Puck", "Charon", "Fenrir", "Zephyr"].find(v => text.includes(v)) || "Kore";
  
  return {
    description: text,
    suggestedVoice
  };
}

export const generateClonedVoice = async (
  referenceBase64: string,
  script: string,
  mimeType: string
): Promise<{ audioUrl: string, analysis: string }> => {
  if (!API_KEY) {
    throw new Error("API Key 缺失。请检查环境配置。");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  try {
    // 步骤 1: 提取指纹
    const { description, suggestedVoice } = await extractAcousticFingerprint(ai, referenceBase64, mimeType);
    console.log("声纹分析完成:", description);

    // 步骤 2: 精准合成
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-preview-tts',
      contents: {
        parts: [
          {
            text: `你现在的任务是复刻以下声纹特征并朗读文案。
            
            【待朗读文案】：
            "${script}"
            
            【目标声纹特征】：
            "${description}"
            
            请严格遵循上述特征，调整你的发音位置、语速、停顿和音色细节。你必须让自己听起来就像是分析报告中描述的那个人。不要使用任何预设的、死板的 AI 腔调。`
          }
        ],
      },
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: suggestedVoice },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts.find(p => p.inlineData)?.inlineData?.data;

    if (!base64Audio) {
      throw new Error("合成阶段未返回有效音频。");
    }

    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    const rawData = decodeBase64(base64Audio);
    const audioBuffer = await decodeAudioData(rawData, audioContext, 24000, 1);
    const wavBlob = audioBufferToWav(audioBuffer);
    
    return {
      audioUrl: URL.createObjectURL(wavBlob),
      analysis: description
    };
  } catch (error: any) {
    console.error("深度克隆流程故障:", error);
    throw new Error(`克隆失败: ${error.message}`);
  }
};
