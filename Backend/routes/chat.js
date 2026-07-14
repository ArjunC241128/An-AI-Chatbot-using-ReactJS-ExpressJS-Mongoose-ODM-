/*
import express from "express";
import Thread from "../models/Thread.js";
const router = express.Router();

router.post("/test", async(req, res) => {
    try {
        const thread = new Thread({
            threadID : "Angan Barua",
            title : "Teting New Thread3"
        });
        const response = await thread.save();
        res.send(response);
    } catch(err) {
        console.log(err);
        res.status(500).json({error : "Failed to save in DB"});
    }
})
export default router;
*/
import express from "express";
import Thread from "../models/Thread.js";
import getOpenAIResponse from "../utils/openai.js";

const router = express.Router();

router.post("/test", async (req, res) => {
    try {
        const thread = new Thread({
            threadID: "abc",
            title: "Testing New Thread2"
        });
        const response = await thread.save();
        res.send(response);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Failed to save in DB" });
    }
});

router.post("/thread", async (req, res) => {
    try {
        const { threadID, title } = req.body;

        if (!threadID) {
            return res.status(400).json({ error: "threadID is required" });
        }

        const thread = new Thread({
            threadID,
            title: title || "New Chat"
        });

        const saved = await thread.save();
        res.status(201).json(saved);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Failed to save in DB" });
    }
});

router.get("/thread", async (req, res) => {
    try {
        const threads = await Thread.find({}).sort({ updatedAt: -1 });
        res.json(threads);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Failed to fetch threads" });
    }
});

router.get("/thread/:threadID", async (req, res) => {
    const { threadID } = req.params;
    try {
        const thread = await Thread.findOne({ threadID });
        if (!thread) {
            return res.status(404).json({ error: "Thread not Found" });
        }
        res.json(thread.messages);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Failed to fetch chat" });
    }
});

router.delete("/thread/:threadID", async (req, res) => {
    const { threadID } = req.params;
    try {
        const deletedThread = await Thread.findOneAndDelete({ threadID });
        if (!deletedThread) {
            return res.status(404).json({ error: "Thread could not be deleted" });
        }
        res.status(200).json({ success: "Thread deleted successfully" });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Failed to delete thread" });
    }
});

router.post("/chat", async (req, res) => {
    const { threadID, message } = req.body;

    if (!threadID || !message) {
        return res.status(400).json({ error: "missing required fields" });
    }

    try {
        let thread = await Thread.findOne({ threadID });

        if (!thread) {
            thread = new Thread({
                threadID,
                title: message,
                messages: [{ role: "user", content: message }]
            });
        } else {
            thread.messages.push({ role: "user", content: message });
        }

        const assistantReply = await getOpenAIResponse(message);
        thread.messages.push({ role: "assistant", content: assistantReply });
        thread.updatedAt = new Date();
        await thread.save();

        res.json({ reply: assistantReply });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "something went wrong" });
    }
});

export default router;