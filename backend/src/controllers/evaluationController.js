const evaluationService = require('../services/evaluationService');

const evaluate = async (req, res) => {
  const { html, css } = req.body;

  // Validação simples para garantir que o código foi enviado
  if (!html || !css) {
    return res.status(400).json({ error: 'HTML e CSS são obrigatórios.' });
  }

  try {
    const result = await evaluationService.sendToSandbox(html, css);
    res.status(200).json(result);
  } catch (error) {
    console.error('Erro no controlador de avaliação:', error);
    res.status(500).json({ 
      success: false,
      message: 'Ocorreu um erro no servidor. Por favor, tente novamente mais tarde.' 
    });
  }
};

module.exports = {
  evaluate,
};