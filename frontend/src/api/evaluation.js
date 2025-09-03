import axios from 'axios';

// A URL do seu backend. Em produção, isso seria uma variável de ambiente.
// Por exemplo: `http://localhost:3001`
const API_BASE_URL = 'http://localhost:3001/api/v1';

export const evaluateCode = async (htmlCode, cssCode) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/evaluate`, {
      html: htmlCode,
      css: cssCode,
    });
    return response.data;
  } catch (error) {
    console.error('Erro na requisição à API:', error);
    // Lançar um erro para ser tratado no App.jsx
    throw new Error('Falha ao conectar com o servidor de avaliação.');
  }
};