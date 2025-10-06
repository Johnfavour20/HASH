
import { GoogleGenAI, Type } from "@google/genai";
import { VerificationResult } from '../types';

// Fix: Initialize GoogleGenAI client directly with process.env.API_KEY as per guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
};

const resultSchema = {
    type: Type.OBJECT,
    properties: {
        status: { type: Type.STRING, enum: ['Valid', 'Pending', 'Fake', 'High Risk', 'Suspicious', 'Known Scam'], description: 'The verification status.'},
        reason: { type: Type.STRING, description: 'A one-sentence reason for the classification.' },
        details: {
            type: Type.OBJECT,
            properties: {
                sender: { type: Type.STRING, description: 'Extracted sender name or address.' },
                receiver: { type: Type.STRING, description: 'Extracted receiver name or address.' },
                amount: { type: Type.STRING, description: 'Extracted transaction amount.' },
                date: { type: Type.STRING, description: 'Extracted transaction date.' },
                history: { type: Type.STRING, description: 'A brief, plausible transaction history for a wallet.' },
            },
        },
    },
    required: ['status', 'reason'],
};

export const verifyReceipt = async (receiptImage: File): Promise<VerificationResult> => {
    const imagePart = await fileToGenerativePart(receiptImage);

    const prompt = `You are an expert fraud detection AI called HASH. Analyze this transaction receipt image. Is it authentic or does it show signs of tampering (e.g., mismatched fonts, alignment issues, edited numbers)? Extract the sender, receiver, amount, and date if possible. Based on your analysis, classify the receipt as 'Valid', 'Suspicious', or 'Fake'. Provide a one-sentence reason for your classification.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [imagePart, { text: prompt }] },
        config: {
            responseMimeType: 'application/json',
            responseSchema: resultSchema,
        }
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as VerificationResult;
};

export const checkWalletOrTx = async (identifier: string): Promise<VerificationResult> => {
    const prompt = `You are an expert crypto fraud detection AI called HASH. I will give you a cryptocurrency wallet address or transaction ID: "${identifier}". Based on the address format and common scam patterns, simulate a check against blockchain explorers. Classify it as 'Valid', 'Pending', 'High Risk', or 'Known Scam'. If it's a wallet, generate a brief, plausible transaction history (e.g., '3 transactions in the last month, no scam reports'). If it's a txID, confirm its status on a simulated blockchain.`;
    
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: resultSchema,
        }
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText) as VerificationResult;
};
