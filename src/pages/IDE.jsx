import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import './IDE.css';

const SAMPLE_FILES = {
  'main.js': {
    language: 'javascript',
    content: `function mergeTeam(members) {
  const room = connect("live");
  room.onEdit(sync);
  // no merge conflicts, ever
  return room;
}

mergeTeam(["Samia", "Tariq", "Nusrat"]);
`,
  },
  'utils.js': {
    language: 'javascript',
    content: `export function formatDate(date) {
  return new Intl.DateTimeFormat("en-US").format(date);
}

export function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
`,
  },
  'styles.css': {
    language: 'css',
    content: `.editor-shell {
  display: flex;
  height: 100vh;
  background: #0D1117;
}
`,
  },
  'README.md': {
    language: 'markdown',
    content: `# CodeCollab Project

Real-time collaborative coding for student teams.

## Getting started
1. Invite your teammates
2. Open a file
3. Start typing together
`,
  },
};

const COLLABORATORS = [
  { name: 'Samia', color: '#7EE787' },
  { name: 'Tariq', color: '#79C0FF' },
  { name: 'Nusrat', color: '#FFA657' },
];

function IDE() {
  const fileNames = Object.keys(SAMPLE_FILES);
  const [openTabs, setOpenTabs] = useState(['main.js', 'utils.js']);
  const [activeFile, setActiveFile] = useState('main.js');
  const [fileContents, setFileContents] = useState(
    Object.fromEntries(fileNames.map((f) => [f, SAMPLE_FILES[f].content]))
  );

  const openFile = (fileName) => {
    if (!openTabs.includes(fileName)) {
      setOpenTabs([...openTabs, fileName]);
    }
    setActiveFile(fileName);
  };

  const closeTab = (e, fileName) => {
    e.stopPropagation();
    const remaining = openTabs.filter((t) => t !== fileName);
    setOpenTabs(remaining);
    if (activeFile === fileName) {
      setActiveFile(remaining[remaining.length - 1] || null);
    }
  };

  const handleEditorChange = (value) => {
    setFileContents((prev) => ({ ...prev, [activeFile]: value }));
  };

  return (
    <div className="ide-page">
      <header className="ide-topbar">
        <Link to="/dashboard" className="ide-logo">
          <span className="ide-bracket">&lt;/&gt;</span>CodeCollab<span className="ide-dot">.</span>
        </Link>
        <div className="ide-project-name">team-project</div>

        <div className="ide-topbar-right">
          <div className="ide-presence">
            {COLLABORATORS.map((c) => (
              <div
                key={c.name}
                className="ide-presence-avatar"
                style={{ background: c.color }}
                title={`${c.name} is active`}
              >
                {c.name.charAt(0)}
              </div>
            ))}
          </div>
          <Link to="/settings" className="ide-icon-btn" title="Settings">⚙</Link>
        </div>
      </header>

      <div className="ide-body">
        <aside className="ide-explorer">
          <div className="ide-explorer-title">Files</div>
          <div className="ide-file-list">
            {fileNames.map((file) => (
              <button
                type="button"
                key={file}
                className={`ide-file-item ${activeFile === file ? 'ide-file-active' : ''}`}
                onClick={() => openFile(file)}
              >
                <span className="ide-file-icon">📄</span>
                {file}
              </button>
            ))}
          </div>

          <div className="ide-explorer-footer">
            <div className="ide-collab-label">Online now</div>
            {COLLABORATORS.map((c) => (
              <div className="ide-collab-row" key={c.name}>
                <span className="ide-collab-dot" style={{ background: c.color }} />
                {c.name}
              </div>
            ))}
          </div>
        </aside>

        <div className="ide-editor-area">
          <div className="ide-tabs">
            {openTabs.map((file) => (
              <div
                key={file}
                className={`ide-tab ${activeFile === file ? 'ide-tab-active' : ''}`}
                onClick={() => setActiveFile(file)}
              >
                {file}
                <span className="ide-tab-close" onClick={(e) => closeTab(e, file)}>×</span>
              </div>
            ))}
          </div>

          <div className="ide-editor-wrap">
            {activeFile ? (
              <Editor
                height="100%"
                language={SAMPLE_FILES[activeFile].language}
                value={fileContents[activeFile]}
                onChange={handleEditorChange}
                theme="vs-dark"
                options={{
                  fontSize: 14,
                  fontFamily: "'JetBrains Mono', monospace",
                  minimap: { enabled: false },
                  scrollBeyondLastLine: false,
                  padding: { top: 16 },
                }}
              />
            ) : (
              <div className="ide-empty-state">Select a file to start editing</div>
            )}
          </div>

          <div className="ide-statusbar">
            <span><span className="ide-live-dot" /> Live · {COLLABORATORS.length} collaborators</span>
            <span>{activeFile ? SAMPLE_FILES[activeFile]?.language : ''}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default IDE;