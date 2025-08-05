import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();

recognition.continuous = true; 
recognition.interimResults = false;
recognition.lang = 'en-US';

export default function VoiceAssistant() {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Set up event handlers
    recognition.onresult = (event) => {
      const command = event.results[event.results.length - 1][0].transcript.trim().toLowerCase();
      setTranscript(command);
      handleVoiceCommand(command);
    };

    recognition.onend = () => {
      if (listening) recognition.start();
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
    };

    // Clean up event handlers on unmount
    return () => {
      recognition.onresult = null;
      recognition.onend = null;
      recognition.onerror = null;
    };
  }, [listening]);

  const handleVoiceCommand = (command) => {
    const cmd = command.toLowerCase();
    if (cmd.includes("home") || cmd.includes("main page") || cmd.includes("dashboard")) navigate("/");
    else if (cmd.includes("cart") || cmd.includes("my cart") || cmd.includes("shopping")) navigate("/cart");
    else if (cmd.includes("order history") || cmd.includes("orders") || cmd.includes("my orders") || cmd.includes("history")) navigate("/orders");
    else if (cmd.includes("checkout") || cmd.includes("payment") || cmd.includes("pay now")) navigate("/checkout");
    else if (cmd.includes("search") || cmd.includes("menu") || cmd.includes("restaurants") || cmd.includes("find food") || cmd.includes("browse")) navigate("/restaurants");
    else if (cmd.includes("login") || cmd.includes("sign in") || cmd.includes("log in")) navigate("/login");
    else if (cmd.includes("signup") || cmd.includes("register") || cmd.includes("sign up")) navigate("/signup");
    else if (cmd.includes("place order") || cmd.includes("order now") || cmd.includes("make order")) navigate("/placeorder");
    else if (cmd.includes("my account") || cmd.includes("profile") || cmd.includes("account")) navigate("/my-account");
    else if (cmd.includes("edit profile") || cmd.includes("update profile") || cmd.includes("change profile")) navigate("/edit-profile");
    else if (cmd.includes("bill") || cmd.includes("invoice")) navigate("/bill");
    else if (cmd.includes("stop listening") || cmd.includes("turn off mic") || cmd.includes("stop mic") || cmd.includes("mic off")) stopListening();
    else console.log("Command not recognized:", command);
  };

  const startListening = () => {
    recognition.start();
    setListening(true);
  };

  const stopListening = () => {
    recognition.stop();
    setListening(false);
  };

  return (
    <div style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 1000 }}>
      <button onClick={startListening} disabled={listening} style={{ background: 'green', color: '#fff', padding: '10px', borderRadius: '10px' }}>
        🎤 Start Mic
      </button>
      <button onClick={stopListening} disabled={!listening} style={{ background: 'red', color: '#fff', padding: '10px', borderRadius: '10px', marginLeft: '10px' }}>
        🛑 Stop Mic
      </button>
      {transcript && (
        <div style={{ marginTop: '10px', color: '#fff', background: '#333', padding: '10px', borderRadius: '8px' }}>
          <strong>Heard:</strong> {transcript}
        </div>
      )}
    </div>
  );
}
