import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [ws, setws] = useState<WebSocket>();
  const [messages, setMessage] = useState<string[]>([]);

  function inistialise() {
    const ws = new WebSocket("ws://localhost:3000");
    return ws;
  }
  useEffect(() => {
    setws(inistialise());
  }, []);
  const onClickHandler = (e) => {
    console.log(text);
    ws?.send(text);
    setText("");
  };

  if (ws) {
    ws.onopen = () => {
      ws.send("hello from client");
    };
    ws.onmessage = async (message: MessageEvent) => {
      const newMessage = await message.data.text();

      setMessage((messages) => [...messages, newMessage]);
    };
  }

  return (
    <div className="main">
      <div className="heading">
        <h1> CHAT APP....</h1>
      </div>
      <div className="messages">
        {messages.map((message) => (
          <ul>
            <li>{message}</li>
          </ul>
        ))}
      </div>
      <div className="bottom">
        <div>
          <input
            className="input"
            onChange={(e) => setText(e.currentTarget.value)}
            value={text}
            placeholder="Enter Message"
          />
        </div>
        <div>
          <button onClick={onClickHandler}>send</button>
        </div>
      </div>
    </div>
  );
}

export default App;
