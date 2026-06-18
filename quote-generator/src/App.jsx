import { useState } from 'react'
import './App.css'

// Initial starting quotes with built-in layout styles ('classic', 'modern', 'bold')
const INITIAL_QUOTES = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs", style: "classic" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon", style: "modern" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt", style: "classic" },
  { text: "Strive not to be a success, but rather to be of value.", author: "Albert Einstein", style: "bold" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky", style: "bold" }
];

function App() {
  // 1. STATE TRACKING
  const [quotesList, setQuotesList] = useState(INITIAL_QUOTES);
  const [history, setHistory] = useState([0]); // Stores array of indexes we have looked at
  const [historyPointer, setHistoryPointer] = useState(0); // Tracks where we are in history
  
  // Custom Form inputs state
  const [newText, setNewText] = useState('');
  const [newAuthor, setNewAuthor] = useState('');

  // Get current active quote safely
  const currentQuoteIndex = history[historyPointer];
  const currentQuote = quotesList[currentQuoteIndex];

  // 2. NAVIGATION LOGIC
  const changeQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotesList.length);
    
    // Create copy of history up to current position, then append new index
    const newHistory = history.slice(0, historyPointer + 1);
    setHistory([...newHistory, randomIndex]);
    setHistoryPointer(newHistory.length); // Move pointer to end
  };

  const goBack = () => {
    if (historyPointer > 0) {
      setHistoryPointer(historyPointer - 1);
    }
  };

  const goForward = () => {
    if (historyPointer < history.length - 1) {
      setHistoryPointer(historyPointer + 1);
    }
  };

  // 3. ADDING CUSTOM QUOTE LOGIC
  const handleAddQuote = (e) => {
    e.preventDefault();
    if (!newText || !newAuthor) return alert("Please fill out both text and author!");

    // Random style assignments for variety
    const styles = ['classic', 'modern', 'bold'];
    const randomStyle = styles[Math.floor(Math.random() * styles.length)];

    const createdQuote = { text: newText, author: newAuthor, style: randomStyle };
    const updatedList = [...quotesList, createdQuote];
    
    setQuotesList(updatedList);
    
    // Instantly force view to show the user's newly created quote
    const nextIndex = updatedList.length - 1;
    setHistory([...history.slice(0, historyPointer + 1), nextIndex]);
    setHistoryPointer(history.length);

    // Clear text boxes
    setNewText('');
    setNewAuthor('');
  };

  // 4. PLATFORM URL ENCODING
  const encodedText = encodeURIComponent(`"${currentQuote.text}" — ${currentQuote.author}`);
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodedText}`;
  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodedText}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=https://your-app.com&quote=${encodedText}`;

  return (
    <div className="app-container">
      <div className="wrapper">
        
        {/* QUOTE DISPLAY CARD */}
        <div className={`quote-card style-${currentQuote.style}`}>
          <p className="quote-text">"{currentQuote.text}"</p>
          <p className="quote-author">— {currentQuote.author}</p>
          
          <div className="button-group">
            {/* History Control Cluster */}
            <div className="nav-buttons">
              <button onClick={goBack} disabled={historyPointer === 0} className="btn-secondary">
                ← Back
              </button>
              <button onClick={changeQuote} className="btn-primary">
                Random Quote
              </button>
              <button onClick={goForward} disabled={historyPointer === history.length - 1} className="btn-secondary">
                Next →
              </button>
            </div>

            {/* Omni-Sharing Platform Cluster */}
            <div className="share-buttons">
              <a href={twitterUrl} target="_blank" rel="noreferrer" className="btn-share tw">X / Twitter</a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="btn-share wa">WhatsApp</a>
              <a href={facebookUrl} target="_blank" rel="noreferrer" className="btn-share fb">Facebook</a>
            </div>
          </div>
        </div>

        {/* CUSTOM USER ADDITION CONTAINER */}
        <div className="input-card">
          <h3>✍️ Add Your Own Custom Quote</h3>
          <form onSubmit={handleAddQuote} className="form-group">
            <input 
              type="text" 
              placeholder="Type your inspiring quote here..." 
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
            />
            <input 
              type="text" 
              placeholder="Author name" 
              value={newAuthor}
              onChange={(e) => setNewAuthor(e.target.value)}
            />
            <button type="submit" className="btn-primary">Inject My Quote Into Pool</button>
          </form>
        </div>

      </div>
    </div>
  )
}

export default App