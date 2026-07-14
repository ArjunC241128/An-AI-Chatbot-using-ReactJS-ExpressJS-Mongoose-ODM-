import './App.css'
import Sidebar from "./Sidebar.jsx";
import ChatWindow from './ChatWindow.jsx';
import { myContext } from './MyContext.jsx';
import {useState} from "react";
import {v1 as uuidv1} from "uuid"
function App() {
    const [prompt, setPrompt] = useState("");
    const [reply, setReply] = useState(null);
    const [currThreadID, SetCurrThreadID] = useState(uuidv1());
    const providerValues = {
      prompt, setPrompt,
      reply, setReply,
      currThreadID, SetCurrThreadID
    };

  return (
    <div className = 'app'>
      <myContext.Provider value = {providerValues}>
    <Sidebar></Sidebar>
    <ChatWindow></ChatWindow>
    </myContext.Provider>
    </div>
  )
}

export default App
