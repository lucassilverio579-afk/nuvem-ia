import express from 'express';
import { GoogleGenAI } from '@google/genai';

const app = express();
const port = process.env.PORT || 3000;

if (!process.env.GEMINI_API_KEY) {
    console.error('Erro: defina GEMINI_API_KEY no ambiente ou no arquivo .env');
    process.exit(1);
}

const ai = new GoogleGenAI({});

app.use(express.json({ limit: '16kb' }));
app.use(express.static('public'));

app.post('/api/chat', async (req, res) => {
    try {
        const mensagem = typeof req.body?.mensagem === 'string'
            ? req.body.mensagem.trim()
            : '';

        if (!mensagem) {
            return res.status(400).json({ erro: 'Envie uma mensagem válida.' });
        }

        if (mensagem.length > 2000) {
            return res.status(400).json({ erro: 'Mensagem longa demais (máximo de 2000 caracteres).' });
        }

        const resposta = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: mensagem,
            config: {
