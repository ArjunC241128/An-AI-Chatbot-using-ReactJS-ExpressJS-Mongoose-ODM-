import React, { useContext } from 'react';
import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import { myContext } from "./MyContext.jsx"; // adjust path/filename to wherever MyContext is actually defined

const ChatWindow = () => {
    const { prompt, setPrompt, reply, setReply, currThreadID } = useContext(myContext);

    const getReply = async () => {
        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: prompt,
                threadID: currThreadID
            })
        };

        try {
            const response = await fetch("http://localhost:3000/api/chat", options);
            const res = await response.json();
            console.log(res);
            setReply(res.reply);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <div className="chatwindow">
            <div className="navbar">
                <span>TitanBot<i className="fa-solid fa-circle-down"></i></span>
            </div>
            <Chat></Chat>
            <div className="Chatinput">
                <div className="userInput">
                    <input
                        placeholder="Ask anything"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                getReply();
                            }
                        }}
                    />
                    <div id="submit" onClick={getReply}>
                        <i className="fa-brands fa-wirsindhandwerk"></i>
                    </div>
                </div>
                <p className="info">
                    TitanBot can make mistakes. Check important info.
                </p>
            </div>
        </div>
    );
};

export default ChatWindow;