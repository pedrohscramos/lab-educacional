const express = require('express');
const cors = require('cors');
const evaluationRoutes = require('./routes/evaluationRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors()); // Permite requisições do frontend
app.use(express.json()); // Habilita o parsing de JSON no corpo da requisição

// Rotas da API
app.use('/api/v1', evaluationRoutes);

// Rota de saúde para verificar se o servidor está ativo
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Backend is running!' });
});

// Inicializa o servidor
app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
});