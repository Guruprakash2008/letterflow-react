
import React, { useState } from 'react';
import { MessageSquareText, X, Send } from 'lucide-react';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);

  function handleSend(event) {
    event.preventDefault();

    if (!input.trim()) return;

    setMessages([...messages, input.trim()]);
    setInput('');
  }

  return (
    <main className="page">
      <section className="intro">
        <span className="tag">REACT JS MINI PROJECT</span>
        <h1>LetterFlow</h1>
        <p>A simple floating text display.</p>
        <p className="instruction">
          Click the button below to start typing.
        </p>
      </section>

      {isOpen && (
        <section className="display-panel">
          <header className="panel-header">
            <div>
              <strong>LetterFlow</strong>
              <span className="subtitle">Your messages</span>
            </div>

            <button
              className="icon-button"
              onClick={() => setIsOpen(false)}
            >
              <X size={19} />
            </button>
          </header>

          <div className="display-area">
            {messages.map((text, index) => (
              <div className="message-bubble" key={index}>
                {text}
              </div>
            ))}
          </div>

          <form className="input-area" onSubmit={handleSend}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type something..."
            />

            <button
              className="send-button"
              type="submit"
              disabled={!input.trim()}
            >
              Send <Send size={15} />
            </button>
          </form>
        </section>
      )}

      <button
        className="floating-button"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={24} /> : <MessageSquareText size={24} />}
      </button>
    </main>
  );
}
