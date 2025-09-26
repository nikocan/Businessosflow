import { GoogleGenAI, Type } from "@google/genai";
import type { AdCopy, AiInsight, CustomerIntent, MarketingAsset, StockMovement } from '../types';

if (!process.env.API_KEY) {
    console.warn("API_KEY environment variable not set. Using a placeholder. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "API_KEY_PLACEHOLDER" });

export const generateSocialMediaPost = async (prompt: string): Promise<{ caption: string, hashtags: string[], imagePrompt: string, imageBase64: string }> => {
    try {
        // Step 1: Generate text content (caption, hashtags, image prompt)
        const textGenerationPrompt = `
        You are a creative social media manager AI. Your task is to generate a complete social media post package based on a user's prompt. The response must be in Turkish.

        User's Idea: "${prompt}"

        Based on this idea, create the following in a JSON object:
        1. "caption": A compelling and engaging caption (max 2-3 sentences).
        2. "hashtags": An array of 3-5 relevant and trending hashtags (without the # symbol).
        3. "imagePrompt": A detailed, descriptive prompt for an AI image generator to create a visually stunning, photorealistic image that matches the caption. Describe the scene, lighting, colors, and mood. For example: "A minimalist flat lay of a cosmetic serum bottle on a white marble surface, next to a fresh green leaf and a few drops of water. Soft, natural morning light."
        `;
        
        const textResponse = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: textGenerationPrompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        caption: { type: Type.STRING },
                        hashtags: { type: Type.ARRAY, items: { type: Type.STRING } },
                        imagePrompt: { type: Type.STRING }
                    },
                    required: ["caption", "hashtags", "imagePrompt"]
                }
            }
        });

        const textResult = JSON.parse(textResponse.text.trim());

        // Step 2: Generate image based on the generated prompt
        const imageResponse = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: textResult.imagePrompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: '1:1',
            },
        });

        if (!imageResponse.generatedImages || imageResponse.generatedImages.length === 0) {
            throw new Error("Image generation failed.");
        }

        const imageBase64 = imageResponse.generatedImages[0].image.imageBytes;

        return {
            caption: textResult.caption,
            hashtags: textResult.hashtags,
            imagePrompt: textResult.imagePrompt,
            imageBase64: imageBase64,
        };

    } catch (error) {
        console.error("Error generating social media post:", error);
        return {
            caption: "İçerik oluşturulamadı. Lütfen isteğinizi kontrol edip tekrar deneyin.",
            hashtags: [],
            imagePrompt: "",
            imageBase64: "", // You could return a placeholder image here
        };
    }
};

export const generateChatReply = async (customerMessage: string, productInfo: string): Promise<string> => {
    try {
        const prompt = `
        Sen bir sosyal medya satış asistanısın. Görevin, müşteri mesajlarına nazik, bilgilendirici ve satışı teşvik edici bir şekilde yanıt vermektir. 
        Müşterinin sorusuna göre hareket et ve satışı tamamlamaya odaklan.

        Ürün Bilgileri: "${productInfo}"
        Müşteri Mesajı: "${customerMessage}"

        Cevap oluştur:
        `;
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                temperature: 0.7,
                topP: 0.95,
            }
        });
        return response.text.trim();
    } catch (error) {
        console.error("Error generating chat reply:", error);
        return "Üzgünüm, şu anda bir sorunla karşılaştım. Lütfen daha sonra tekrar deneyin.";
    }
};

export const analyzeCustomerIntent = async (customerMessage: string, productCatalog: string[]): Promise<CustomerIntent> => {
    try {
        const prompt = `
        You are an advanced AI assistant for an e-commerce business. Your task is to analyze an incoming customer message in Turkish and return a detailed analysis in a JSON object.

        The customer message is: "${customerMessage}"
        Available products in catalog: ${productCatalog.join(', ')}.

        Analyze the message and return a JSON object with the following structure:
        1.  "intent": Classify the primary intent. Must be one of: 'purchase', 'inquiry', 'support', 'compliment', 'complaint', 'greeting', 'other'.
        2.  "entities": An object containing extracted information.
            - "productName": If a product from the catalog is mentioned, extract its name exactly. Otherwise, null.
            - "orderId": If an order ID is mentioned (e.g., #1234, TR-1025), extract it. Otherwise, null.
        3.  "duygu": Analyze the sentiment. Must be 'Pozitif', 'Negatif', or 'Nötr'.
        4.  "potansiyel": Estimate the sales potential. Must be 'Yüksek', 'Orta', or 'Düşük'. 'Yüksek' for clear purchase intent, 'Orta' for strong interest, 'Düşük' for general questions or support.
        5.  "aciliyet": Estimate the urgency. Must be 'yüksek', 'orta', or 'düşük'.
        6.  "güvenSkoru": An integer from 0 to 100 representing your confidence in this analysis.
        7.  "anahtarKelimeler": An array of 3-5 key Turkish words or short phrases from the message.
        8.  "suggestedReply": Based on the intent, generate a suitable reply in Turkish. Be encouraging for 'purchase', informative for 'inquiry', and empathetic for 'support'.
        `;
        
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        intent: { type: Type.STRING },
                        entities: {
                            type: Type.OBJECT,
                            properties: {
                                productName: { type: Type.STRING },
                                orderId: { type: Type.STRING },
                            }
                        },
                        duygu: { type: Type.STRING },
                        potansiyel: { type: Type.STRING },
                        aciliyet: { type: Type.STRING },
                        güvenSkoru: { type: Type.INTEGER },
                        anahtarKelimeler: { type: Type.ARRAY, items: { type: Type.STRING } },
                        suggestedReply: { type: Type.STRING }
                    },
                    required: ["intent", "entities", "duygu", "potansiyel", "aciliyet", "güvenSkoru", "anahtarKelimeler", "suggestedReply"]
                },
            },
        });

        const jsonText = response.text.trim();
        return JSON.parse(jsonText) as CustomerIntent;

    } catch (error) {
        console.error("Error analyzing customer intent:", error);
        return {
            intent: 'other',
            entities: {},
            suggestedReply: "Üzgünüm, mesajınızı şu anda analiz edemedim. Lütfen farklı bir şekilde ifade etmeyi deneyin.",
            duygu: 'Nötr',
            potansiyel: 'Düşük',
            aciliyet: 'düşük',
            güvenSkoru: 0,
            anahtarKelimeler: [],
        };
    }
};

export const generateAdCopy = async (productInfo: string, targetAudience: string, platform: string): Promise<AdCopy> => {
     try {
        const prompt = `
        Bir ürün için ${platform} platformunda yayınlanacak bir reklam metni oluştur.
        
        Ürün Bilgileri: "${productInfo}"
        Hedef Kitle: "${targetAudience}"
        
        JSON formatında bir başlık (headline), ana metin (body) ve bir eylem çağrısı (cta) oluştur.
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        headline: { type: Type.STRING, description: 'Dikkat çekici reklam başlığı' },
                        body: { type: Type.STRING, description: 'Ürünü ve faydalarını açıklayan ana metin' },
                        cta: { type: Type.STRING, description: 'Kullanıcıyı harekete geçirecek eylem çağrısı (örn: "Hemen Satın Al")' },
                    },
                    required: ["headline", "body", "cta"]
                },
            },
        });
        
        const jsonText = response.text.trim();
        return JSON.parse(jsonText) as AdCopy;
    } catch (error) {
        console.error("Error generating ad copy:", error);
        return {
            headline: "Reklam metni oluşturulamadı.",
            body: "Lütfen ürün bilgilerini kontrol edip tekrar deneyin.",
            cta: "Tekrar Dene"
        };
    }
};

export const generateProductTags = async (productDescription: string, stockMovements: StockMovement[]): Promise<string[]> => {
    try {
        const movementSummary = stockMovements.length > 0
            ? stockMovements.slice(0, 10).map(m =>
                `- ${m.date}: ${m.type} ${m.quantity} adet, Sebep: ${m.reason}`
            ).join('\n')
            : "Stok hareketi yok.";

        const prompt = `
        Sen akıllı bir e-ticaret ürün kategorizasyon asistanısın.
        Görevin, bir ürünün açıklaması ve son stok hareketlerini analiz ederek SEO dostu ve pazarlama odaklı etiketler önermek.
        Müşteri davranışını, ürün özelliklerini ve satış performansını anlamaya çalış. Cevapların Türkçe olmalı.
        
        Ürün Açıklaması:
        "${productDescription}"

        Son Stok Hareketleri:
        ${movementSummary}

        Analiz Yönergeleri:
        - Ürün açıklamasından içerik, fayda, hedef kitle ve kullanım ile ilgili anahtar kelimeler çıkar (örn: 'vegan', 'yaşlanma karşıtı', 'yağlı cilt').
        - Stok hareketlerini yorumla: 'Satış' nedeniyle yüksek adetli 'Çıkış' hareketleri 'çok satan' veya 'popüler' etiketini düşündürebilir. 'Yeni Mal Alımı' nedeniyle 'Giriş' hareketi 'stoklar yenilendi' veya 'yeni sezon' anlamına gelebilir. 'İade' nedeniyle sık 'Giriş' olması bir soruna işaret edebilir.

        Bu birleşik analize dayanarak, en alakalı 5-7 etiketi oluştur.

        JSON formatında "tags" adında bir anahtar içeren ve etiketlerin bir dizi olduğu bir nesne döndür.
        Örnek: { "tags": ["çok satan", "nemlendirici", "vegan", "leke karşıtı", "stoklar yenilendi"] }
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        tags: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.STRING,
                                description: 'SEO dostu bir ürün etiketi'
                            }
                        }
                    },
                    required: ["tags"]
                },
            },
        });

        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);
        return result.tags as string[];
    } catch (error) {
        console.error("Error generating product tags:", error);
        return [];
    }
};

export const generateTagsFromInteractions = async (productDescription: string, customerMessages: string[]): Promise<string[]> => {
    try {
        const prompt = `
        Sen akıllı bir e-ticaret ürün kategorizasyon asistanısın.
        Görevin, bir ürünün açıklaması ve o ürün hakkındaki müşteri mesajlarını analiz ederek SEO dostu etiketler önermek.
        Müşterilerin sorduğu sorulara, kullandıkları dile, belirttikleri özelliklere ve endişelere odaklan.
        
        Ürün Açıklaması: "${productDescription}"

        Müşteri Mesajları:
        ${customerMessages.map(msg => `- "${msg}"`).join('\n')}

        Bu bilgilere dayanarak, müşterilerin ilgisini çekebilecek ve arama potansiyeli olan anahtar kelimelerden oluşan etiketler oluştur.
        En fazla 5-7 adet etiket oluştur.

        JSON formatında "tags" adında bir anahtar içeren ve etiketlerin bir dizi olduğu bir nesne döndür.
        Örnek: { "tags": ["etiket1", "etiket2", "etiket3"] }
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        tags: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.STRING,
                                description: 'Müşteri etkileşimlerinden türetilmiş SEO dostu ürün etiketi'
                            }
                        }
                    },
                    required: ["tags"]
                },
            },
        });

        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);
        return result.tags as string[];
    } catch (error) {
        console.error("Error generating product tags from interactions:", error);
        return [];
    }
};

export const generateAnalyticsInsights = async (kpiSummary: string): Promise<AiInsight[]> => {
    try {
        const prompt = `
        Sen bir uzman iş zekası analistisin. Görevin, sağlanan KPI özetini analiz ederek önemli trendleri, anormallikleri ve işletme için eyleme geçirilebilir tavsiyeleri belirlemektir. Cevapların kısa, net ve veri odaklı olmalıdır.

        Analiz Edilecek KPI Özeti:
        "${kpiSummary}"

        Bu verilere dayanarak, aşağıdaki JSON formatında 3 ila 5 adet analiz çıktısı oluştur:
        - type: 'trend', 'anomaly', veya 'recommendation' olabilir.
        - title: Analizin kısa başlığı.
        - description: Analizin detaylı açıklaması ve işletme için anlamı.
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        insights: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    type: { type: Type.STRING, description: "Analizin türü" },
                                    title: { type: Type.STRING, description: "Analizin başlığı" },
                                    description: { type: Type.STRING, description: "Analizin açıklaması" }
                                },
                                required: ["type", "title", "description"]
                            }
                        }
                    },
                    required: ["insights"]
                },
            },
        });
        
        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);
        return result.insights as AiInsight[];

    } catch (error) {
        console.error("Error generating analytics insights:", error);
        return [
            {
                type: 'anomaly',
                title: 'AI Analizi Başarısız Oldu',
                description: 'Analitik zeka modülü şu anda bir hatayla karşılaştı. Lütfen API anahtarınızı kontrol edin ve daha sonra tekrar deneyin.'
            }
        ];
    }
};

export const generateSocialMediaInsights = async (socialMediaSummary: string): Promise<AiInsight[]> => {
    try {
        const prompt = `
        You are an expert social media strategist AI. Your task is to analyze a summary of social media performance and generate actionable insights and recommendations. The response must be in Turkish.

        Social Media Performance Summary to Analyze:
        "${socialMediaSummary}"

        Based on this data, generate 2-3 insights in a JSON object format. Each insight should have:
        - "type": Can be 'trend' (a pattern you've noticed), 'anomaly' (something unusual), or 'recommendation' (a direct suggestion).
        - "title": A short, catchy title for the insight.
        - "description": A detailed explanation of the insight and what action should be taken.

        Example recommendation: If top posts are about a specific product, recommend a campaign for it. If engagement is high at a certain time, recommend posting more at that time.
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        insights: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    type: { type: Type.STRING, description: "The type of insight" },
                                    title: { type: Type.STRING, description: "The title of the insight" },
                                    description: { type: Type.STRING, description: "The detailed description of the insight" }
                                },
                                required: ["type", "title", "description"]
                            }
                        }
                    },
                    required: ["insights"]
                },
            },
        });
        
        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);
        return result.insights as AiInsight[];

    } catch (error) {
        console.error("Error generating social media insights:", error);
        return [
            {
                type: 'anomaly',
                title: 'AI Analizi Başarısız Oldu',
                description: 'Sosyal medya zeka modülü bir hatayla karşılaştı. Lütfen API anahtarınızı kontrol edin ve tekrar deneyin.'
            }
        ];
    }
};

export const generateMarketingIdea = async (prompt: string): Promise<Partial<MarketingAsset>> => {
    try {
        const fullPrompt = `
        You are a creative marketing strategist AI. Based on the user's prompt, generate a marketing asset idea. The response must be in Turkish and in a valid JSON format.

        User's prompt: "${prompt}"

        Generate a JSON object with the following keys:
        - "title": A catchy and descriptive title for the marketing asset.
        - "type": Classify the asset type. Must be one of: 'Video', 'Görsel', 'Metin'.
        - "platform": Suggest the best platform. Must be one of: 'Facebook', 'Instagram', 'TikTok', 'Genel'.
        - "content": A brief description or a creative brief for the asset.
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: fullPrompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        title: { type: Type.STRING },
                        type: { type: Type.STRING },
                        platform: { type: Type.STRING },
                        content: { type: Type.STRING }
                    },
                    required: ["title", "type", "platform", "content"]
                }
            }
        });

        const jsonText = response.text.trim();
        return JSON.parse(jsonText) as Partial<MarketingAsset>;

    } catch (error) {
        console.error("Error generating marketing idea:", error);
        return {
            title: "AI Fikir Üretemedi",
            content: "Lütfen isteminizi kontrol edip tekrar deneyin.",
            type: 'Metin',
            platform: 'Genel',
        };
    }
};