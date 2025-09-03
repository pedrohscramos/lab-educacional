const puppeteer = require('puppeteer');

// Função para rodar a avaliação
async function runEvaluation(htmlCode, cssCode) {
  let browser = null;

  try {
    // A chave para o sandboxing com Docker é usar as opções 'no-sandbox' e 'disable-setuid-sandbox'
    // que são necessárias para rodar o Puppeteer em ambientes Docker sem privilégios de root.
    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    const page = await browser.newPage();

    // Define um tempo limite para a execução do código do aluno
    const executionTimeout = 5000; // 5 segundos

    // Monta a página com o código do aluno
    await page.setContent(`
      <!DOCTYPE html>
      <html>
      <head>
        <style>${cssCode}</style>
      </head>
      <body>
        ${htmlCode}
      </body>
      </html>
    `, { waitUntil: 'domcontentloaded', timeout: executionTimeout });

    // Lógica de Avaliação
    const evaluationResult = await page.evaluate(async () => {
      const results = {};
      const passed = [];
      const failed = [];

      // Critérios de avaliação
      const criteria = [
        // Teste 1: Verificar se existe um h1
        {
          id: 'h1_exists',
          description: 'A página deve conter um título de nível 1 (<h1>).',
          test: () => {
            const heading = document.querySelector('h1');
            return heading !== null;
          }
        },
        // Teste 2: Verificar a cor do h1
        {
          id: 'h1_is_red',
          description: 'O título deve ter a cor vermelha.',
          test: () => {
            const heading = document.querySelector('h1');
            if (!heading) return false;
            // Pega o estilo computado para verificar se a cor foi aplicada corretamente
            const color = window.getComputedStyle(heading).getPropertyValue('color');
            return color === 'rgb(255, 0, 0)'; // Cor vermelha (rgb)
          }
        },
        // Teste 3: Verificar se existe um parágrafo
        {
          id: 'p_exists',
          description: 'A página deve conter um parágrafo (<p>).',
          test: () => {
            const paragraph = document.querySelector('p');
            return paragraph !== null;
          }
        },
        // Teste 4: Verificar a cor do parágrafo
        {
          id: 'p_is_blue',
          description: 'O parágrafo deve ter a cor azul.',
          test: () => {
            const paragraph = document.querySelector('p');
            if (!paragraph) return false;
            const color = window.getComputedStyle(paragraph).getPropertyValue('color');
            return color === 'rgb(0, 0, 255)'; // Cor azul (rgb)
          }
        }
      ];

      // Executa todos os testes e coleta os resultados
      criteria.forEach(criterion => {
        const testPassed = criterion.test();
        results[criterion.id] = {
          passed: testPassed,
          description: criterion.description
        };
        if (testPassed) {
          passed.push(criterion);
        } else {
          failed.push(criterion);
        }
      });
      
      return {
        success: failed.length === 0,
        message: failed.length === 0 ? 'Parabéns! Todos os testes foram aprovados.' : 'Alguns testes falharam. Verifique os detalhes abaixo.',
        details: results
      };
    }, { timeout: executionTimeout });

    return evaluationResult;
  } catch (error) {
    console.error('Puppeteer falhou:', error);
    // Retorna um erro genérico para o frontend
    return {
      success: false,
      message: 'O código enviado não pôde ser avaliado. Verifique sua sintaxe.'
    };
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

module.exports = { runEvaluation };