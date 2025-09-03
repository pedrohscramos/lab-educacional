const express = require('express');
const { runEvaluation } = require('./engine/evaluationEngine');

const app = express();
const PORT = 3002;

app.use(express.json());

// Endpoint de avaliação
app.post('/evaluate', async (req, res) => {
  const { html, css } = req.body;

  if (!html || !css) {
    return res.status(400).json({ success: false, message: 'HTML e CSS são obrigatórios.' });
  }

  try {
    const result = await runEvaluation(html, css);
    res.status(200).json(result);
  } catch (error) {
    console.error('Erro no processamento da avaliação:', error);
    res.status(500).json({
      success: false,
      message: 'Erro interno no servidor de avaliação.'
    });
  }
});

app.listen(PORT, () => {
  console.log(`Sandbox server listening on port ${PORT}`);
});