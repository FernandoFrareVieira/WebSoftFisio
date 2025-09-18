import { useState, useEffect } from "react";
import messageService from "./services/messageService";
import './App.css';

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchMessage = async () => {
      try {
        const data = await messageService.getWelcomeMessage();
        setMessage(data.message);
      } catch (error) {
        console.error("Deu erro!", error);
        setMessage("Não foi possível buscar o servidor");
      }
    };

    fetchMessage();
  }, []);

  return (
    <>
      <h1>Comunicação Frontend-Backend</h1>
      <h2>Mensagem do Servidor:</h2>
      <p style={{ fontSize: '24px', color: '#007AFF' }}>
        {message || "Carregando..."}
      </p>
    </>
  );
}

export default App;