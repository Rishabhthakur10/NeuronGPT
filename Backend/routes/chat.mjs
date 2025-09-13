import express from "express";
import Thread from "../models/Thread.mjs";
import getGeminiAiResponse from "../utils/Gemini.mjs";
const router = express.Router();

//test
router.post("/test",async(req,res) =>{
    try{
        const thread = new Thread({
            threadId: "ABC",
            title: "Testing3 New Thread"
        });
        const response = await thread.save();
        res.send(response);
    }catch(err){
        console.log(err);
        res.status(500).json({error: "Failed to save n DB"});
    }
});


//Get all Threads
// Get all Threads
router.get("/thread", async (req, res) => {
  try {
    const threads = await Thread.find({}).sort({ updatedAt: -1 }); 
    // descending order of updatedAt ... most recent on top
    return res.json(threads);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to fetch threads" });
  }
});

// Get single Thread by threadId
router.get("/thread/:threadId", async (req, res) => {
  const { threadId } = req.params;
  try {
    const thread = await Thread.findOne({ threadId });

    if (!thread) {
      return res.status(404).json({ error: "Thread not found" });
    }

    return res.json(thread.messages);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to fetch thread" });
  }
});

// router.get("/thread",async(req,res) =>{
//     try{
//         const threads = await Thread.find({}).sort({updatedAt:-1});
//         //decending order of updatedAt ...most recent chaton top
//         res.json(threads);
//     }catch(err){
//         console.log(err);
//         res.status(500).json({error:"Fail to fetch Threads"});
//     }
// });

// router.get("/thread/:threadId",async(req,res) =>{
//     const {threadId} = req.params;
//     try{
//         const thread = await Thread.findOne({threadId});
//         if(!thread){
//             res.status(404).json({error:"Thread not found"});
//         }
//         res.json(thread.messages);
//     }catch(err){
//         console.log(err);
//         res.status(500).json({error:"Failed to fetch Threads"});
//     }
// });



router.delete("/thread/:threadId", async (req, res) => {
  const { threadId } = req.params;

  try {
    const deletedThread = await Thread.findOneAndDelete({ threadId });

    if (!deletedThread) {
      return res.status(404).json({ error: "Thread not found" });
    }

    return res.status(200).json({ success: "Thread deleted Successfully" });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to delete thread" });
  }
});

// router.delete("/thread/:threadId",async(req,res) =>{
//     const {threadId} = req.params;
//     try{
//         const deletedThread = await Thread.findOneAndDelete({threadId});
//         if(!deletedThread){
//             res.status(404).json({error:"Thread not found"});
//         }
//         res.status(200).json({success: "Thread deleted Successfully"});
//     }catch(err){
//         console.log(err);
//         res.status(500).json({error:"Failed to fetch Threads"});
//     }
// });



router.post("/chat", async (req, res) => {
  const { threadId, message } = req.body;

  if (!threadId || !message) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    let thread = await Thread.findOne({ threadId });

    if (!thread) {
      // create new thread
      thread = new Thread({
        threadId,
        title: message,
        messages: [{ role: "user", content: message }]
      });
    } else {
      thread.messages.push({ role: "user", content: message });
    }

    const assistantReply = await getGeminiAiResponse(message);

    thread.messages.push({ role: "assistant", content: assistantReply });
    thread.updatedAt = new Date();

    await thread.save();
    res.json({ reply: assistantReply });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});


// router.post("/chat",async(req,res)=>{
//     const {threadId,message} = req.body;

//     if(!threadId || !message){
//         res.status(404).json({error:"missing required fields"});
//     }
//     try{
//         const thread = await Thread.findOne({threadId});

//         if(!thread){
//             //create new thread
//             thread = new Thread({
//                 threadId,
//                 title:message,
//                 messages:[{role:"user",content:message}]
//             });
//         }else{
//             thread.messages.push({role:"user",content:message});
//         }

//         const assistantReply = await getGeminiAiResponse(message);

//         thread.messages.push({role:"assistant",content:assistantReply});
//         thread.updatedAt = new Date();
//         await thread.save();
//         res.json({reply: assistantReply});
//     }catch(err){
//         console.log(err);
//         res.status(500).json({error:"Something went wrong"});
//     }
// });


export default router;