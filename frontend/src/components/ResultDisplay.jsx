import React from 'react';

const ResultDisplay = ({ result }) => {
  if (!result) {
    return null;
  }

  const { success, message, details } = result;

  const resultClass = success ? 'result-success' : 'result-failure';

  return (
    <div className={`result-container ${resultClass}`}>
      <p className="result-message">
        {success ? '🎉 Parabéns! Você acertou!' : '❌ Ops! Tente novamente.'}
      </p>
      {message && <p className="result-main-message">{message}</p>}
      
      {details && (
        <ul className="result-details">
          {Object.entries(details).map(([key, detail]) => (
            <li key={key} className={detail.passed ? 'detail-passed' : 'detail-failed'}>
              {detail.passed ? '✅' : '❌'} {detail.description}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ResultDisplay;