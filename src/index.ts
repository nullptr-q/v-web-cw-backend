import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Пример эндпоинта
app.get('/api/text', (req, res) => {
    const snippets = [
        'function greet(name: string): string { return `Hello, ${name}!`; }',
        'console.log("Hello World");',
        'const sum = (a: number, b: number) => a + b;',
    ];
    const random = snippets[Math.floor(Math.random() * snippets.length)];
    res.json({ text: random });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Backend running on http://localhost:${PORT}`);
});