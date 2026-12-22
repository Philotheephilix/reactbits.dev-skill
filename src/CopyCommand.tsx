import React, { useRef, useState } from 'react';

export function CopyCommand({ command }: { command: string }) {
  const [message, setMessage] = useState('');
  const field = useRef<HTMLTextAreaElement>(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setMessage('Copied');
    } catch {
      field.current?.focus();
      field.current?.select();
      setMessage('Select the command and copy it manually.');
    }
  }
  return <div className="command-block">
    <textarea ref={field} aria-label="Installation command" readOnly spellCheck={false} value={command} rows={command.includes('\n') ? 4 : 2}/>
    <button type="button" onClick={copy} aria-label="Copy command"><span aria-hidden="true">⧉</span><span>Copy</span></button>
    <span className="copy-feedback" role="status">{message}</span>
  </div>;
}
