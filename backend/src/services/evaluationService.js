const axios = require('axios');

// URL do serviço de avaliação (o sandbox)
// O nome do serviço no Docker Compose (`evaluator`) é usado como hostname.
const SANDBOX_URL = 'http://localhost:3002/evaluate';

const sendToSandbox = async (htmlCode, cssCode) => {
  try {
    const response = await axios.post(SANDBOX_URL, {
      html: htmlCode,
      css: cssCode,
    }, {
      // Adiciona um tempo limite para a requisição, evitando que um código malicioso trave o backend
      timeout: 15000 // 15 segundos
    });

    // Retorna a resposta que vem do sandbox diretamente para o controlador
    return response.data;

  } catch (error) {
    console.error('Erro ao conectar ou receber resposta do sandbox:', error.message);
    if (error.code === 'ECONNABORTED') {
      throw new Error('Sandbox de avaliação excedeu o tempo limite.');
    }
    // Repassa o erro para o controlador para que ele o trate adequadamente
    throw new Error('Falha na comunicação com o serviço de avaliação.');
  }
};

module.exports = {
  sendToSandbox,
};