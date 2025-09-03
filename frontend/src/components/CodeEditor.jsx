import React from 'react';
import Editor from '@monaco-editor/react';

const CodeEditor = ({ language, value, onChange }) => {
  return (
    <div style={{ height: '400px', width: '100%' }}>
      <Editor
        height="100%"
        language={language}
        defaultValue={value}
        value={value}
        onChange={onChange}
        theme="vs-dark" // Tema escuro para melhor visualização
        options={{
          minimap: { enabled: false }, // Desabilita o minimap para economizar espaço
          fontFamily: 'Fira Code, monospace',
          fontSize: 14,
          wordWrap: 'on',
        }}
      />
    </div>
  );
};

export default CodeEditor;