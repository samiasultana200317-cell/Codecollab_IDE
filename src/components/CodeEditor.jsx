import React from 'react';
import Editor from '@monaco-editor/react';
import './CodeEditor.css';

function CodeEditor({
  value = '',
  language = 'javascript',
  onChange,
  height = '100%',
  readOnly = false,
}) {
  return (
    <div className="ce-wrapper">
      <Editor
        height={height}
        language={language}
        value={value}
        onChange={onChange}
        theme="vs-dark"
        options={{
          fontSize: 14,
          fontFamily: "'JetBrains Mono', monospace",
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          padding: { top: 16 },
          readOnly: readOnly,
          wordWrap: 'on',
          tabSize: 2,
          automaticLayout: true,
          lineNumbersMinChars: 3,
          folding: true,
          renderLineHighlight: 'line',
          cursorBlinking: 'smooth',
          smoothScrolling: true,
        }}
      />
    </div>
  );
}

export default CodeEditor;