import React from 'react';

const TOKEN_REGEX =
  /(#.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\b(if|elif|else|for|in|while|break|continue|and|or|not|True|False)\b|\b([a-zA-Z_][a-zA-Z0-9_]*)(?=\s*\()|\b(\d+)\b|(>=|<=|==|!=|[<>+\-=:])/g;

export function renderHighlightedPythonLine(line: string): React.ReactNode {
  if (!line) return ' ';

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  TOKEN_REGEX.lastIndex = 0;
  let key = 0;

  while ((match = TOKEN_REGEX.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <span key={key++} className="text-slate-100">
          {line.slice(lastIndex, match.index)}
        </span>
      );
    }

    if (match[1]) {
      parts.push(
        <span key={key++} className="text-slate-400 italic">
          {match[1]}
        </span>
      );
    } else if (match[2]) {
      parts.push(
        <span key={key++} className="text-emerald-300">
          {match[2]}
        </span>
      );
    } else if (match[3]) {
      parts.push(
        <span key={key++} className="text-amber-300 font-semibold">
          {match[3]}
        </span>
      );
    } else if (match[4]) {
      parts.push(
        <span key={key++} className="text-sky-300">
          {match[4]}
        </span>
      );
    } else if (match[5]) {
      parts.push(
        <span key={key++} className="text-rose-300">
          {match[5]}
        </span>
      );
    } else if (match[6]) {
      parts.push(
        <span key={key++} className="text-amber-200/90">
          {match[6]}
        </span>
      );
    }

    lastIndex = TOKEN_REGEX.lastIndex;
  }

  if (lastIndex < line.length) {
    parts.push(
      <span key={key++} className="text-slate-100">
        {line.slice(lastIndex)}
      </span>
    );
  }

  return parts;
}
