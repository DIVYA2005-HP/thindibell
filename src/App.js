import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { CartProvider } from './pages/Cart';
import Home from './pages/Home';
import Restaurants from './pages/Restaurants';
import Menu from './pages/Menu';
import Cart from './pages/Cart';
import OrderHistory from './pages/OrderHistory';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Checkout from './pages/Checkout';
import Placeorder from './pages/Placeorder';
import Bill from './pages/Bill';
import Navbar from './components/Navbar';

const VoiceAssistant = () => {
  const recognitionRef = useRef(null);
  const navigate = useNavigate();
  const [listening, setListening] = useState(false);
  const [lastCommand, setLastCommand] = useState('');

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition not supported in your browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onresult = (event) => {
      const command = event.results[0][0].transcript.toLowerCase();
      setLastCommand(command);
      console.log("Command:", command);
      handleCommand(command);
    };

    recognition.onend = () => {
      if (listening) recognition.start(); // Keep listening if toggled ON
    };

    recognitionRef.current = recognition;
  }, [listening]);

  const handleCommand = (cmd) => {
    if (cmd.includes('home')) navigate('/');
    else if (cmd.includes('menu')) navigate('/restaurants');
    else if (cmd.includes('cart')) navigate('/cart');
    else if (cmd.includes('order') || cmd.includes('place order')) navigate('/placeorder');
    else if (cmd.includes('login')) navigate('/login');
    else if (cmd.includes('signup')) navigate('/signup');
    else if (cmd.includes('bill')) navigate('/bill');
    else if (cmd.includes('history')) navigate('/orders');
    else if (cmd.includes('check out')) navigate('/checkout');
    else if (cmd.includes('pizza')) navigate('/menu/1'); // example menu ID for pizza
    else alert(`Command "${cmd}" not recognized`);
  };

  const toggleMic = () => {
    if (!recognitionRef.current) return;

    if (listening) {
      recognitionRef.current.stop();
      setListening(false);
    } else {
      recognitionRef.current.start();
      setListening(true);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      bottom: 20,
      right: 20,
      zIndex: 999,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end'
    }}>
      <button
        onClick={toggleMic}
        style={{
          backgroundColor: listening ? '#ff4d4f' : '#888',
          color: '#fff',
          padding: '10px 16px',
          fontSize: '1rem',
          border: 'none',
          borderRadius: '50px',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
        }}
      >
        {listening ? '🎙️ Listening (click to stop)' : '🎤 Start Voice Assistant'}
      </button>
      {lastCommand && (
        <div style={{
          marginTop: '8px',
          background: '#fff',
          padding: '8px 14px',
          borderRadius: '6px',
          boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
          fontSize: '0.9rem'
        }}>
          <strong>Heard:</strong> {lastCommand}
        </div>
      )}
    </div>
  );
};

function App() {
  return (
    <CartProvider>
      <Router>
        <Navbar />
        <div style={{ height: "70px" }}></div>

        {/* Voice Assistant Always Active */}
        <VoiceAssistant />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/restaurants" element={<Restaurants />} />
          <Route path="/menu/:id" element={<Menu />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<OrderHistory />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/placeorder" element={<Placeorder />} />
          <Route path="/bill" element={<Bill />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
