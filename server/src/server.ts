import express from 'express';
import cors from 'cors';

const app = express();
const port = 3333;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    return res.json({ message: "Olá do backend"});
});

app.listen(port, () => {
    console.log(`Servidor backend funcionando na porta ${port}`);
});     