import React, { useState } from 'react';
import CodeEditor from './components/CodeEditor';
import ResultDisplay from './components/ResultDisplay';
import { evaluateCode } from './api/evaluation';
import './App.css';

function App() {
  // Estados para armazenar o código do aluno e o resultado da avaliação
  const [htmlCode, setHtmlCode] = useState('');
  const [cssCode, setCssCode] = useState('/* Digite seu CSS aqui */');
  const [evaluationResult, setEvaluationResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Função para enviar o código ao backend
  const handleEvaluate = async () => {
    setIsLoading(true);
    setEvaluationResult(null); // Limpa o resultado anterior

    try {
      const result = await evaluateCode(htmlCode, cssCode);
      setEvaluationResult(result);
    } catch (error) {
      console.error('Erro ao avaliar o código:', error);
      setEvaluationResult({
        success: false,
        message: 'Ocorreu um erro ao conectar com o servidor de avaliação.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Exemplo de um problema ou desafio
  const problemDescription = `
    <h1>Desafio: Meu Primeiro Título</h1>
    <p>Crie uma página com um título de nível 1 (h1) e um parágrafo. O título deve ter a cor vermelha e o parágrafo a cor azul.</p>
    <ul>
      <li>Use a tag <code>&lt;h1&gt;</code> para o título.</li>
      <li>Use a tag <code>&lt;p&gt;</code> para o parágrafo.</li>
      <li>Em seu CSS, aplique <code>color: red;</code> ao <code>h1</code>.</li>
      <li>Aplique <code>color: blue;</code> ao <code>p</code>.</li>
    </ul>
  `;

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Laboratório de HTML & CSS</h1>
      </header>

      <main className="main-content">
        <section className="problem-section">
          <h2>Instruções</h2>
          <div dangerouslySetInnerHTML={{ __html: problemDescription }} className="problem-description"></div>
        </section>

        <section className="editor-section">
          <div className="code-editors">
            <div className="editor-box">
              <h3>Código HTML</h3>
              <CodeEditor language="html" value={htmlCode} onChange={setHtmlCode} />
            </div>
            <div className="editor-box">
              <h3>Código CSS</h3>
              <CodeEditor language="css" value={cssCode} onChange={setCssCode} />
            </div>
          </div>
          <button onClick={handleEvaluate} disabled={isLoading} className="evaluate-button">
            {isLoading ? 'Avaliando...' : 'Avaliar Código'}
          </button>
        </section>

        <section className="result-section">
          <h2>Resultado da Avaliação</h2>
          {evaluationResult && <ResultDisplay result={evaluationResult} />}
        </section>
      </main>

      <aside className="preview-section">
        <h2>Visualização ao Vivo</h2>
        <div className="live-preview-container">
          {/* O iframe é usado para isolar o código do aluno, evitando que afete a página principal */}
          <iframe
            title="Live Preview"
            sandbox="allow-scripts allow-forms allow-same-origin"
            srcDoc={`
              <!DOCTYPE html>
              <html>
              <head>
                <style>${cssCode}</style>
              </head>
              <body>
                ${htmlCode}
              </body>
              </html>
            `}
            width="100%"
            height="100%"
            frameBorder="0"
          ></iframe>
        </div>
      </aside>
    </div>
  );
}

export default App;