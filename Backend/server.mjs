import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.mjs";

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(cors());

app.use("/api", chatRoutes);


app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
  connectDB();
});

const connectDB = async() =>{
  try{
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected with Database!")
  }catch(err){
    console.log("Failed to connect with DB", err);
  }
}









// app.post("/test", async (req, res) => {
//   try {
//     const userMessage = req.body.message || "Hello Gemini!";

//     const response = await fetch(
//       `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
//       {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           contents: [
//             {
//               parts: [
//                 { text: userMessage }
//               ]
//             }
//           ],
//           generationConfig: {
//             maxOutputTokens: 200,
//             temperature: 0.8
//           }
//         })
//       }
//     );

//     const data = await response.json();
//     console.log("Full Gemini Response:", JSON.stringify(data, null, 2));

//     // const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "No reply";
//     res.send(reply);

//   } catch (err) {
//     console.error("Error calling Gemini API:", err);
//     res.status(500).json({ error: "Something went wrong" });
//   }
// });


















// import express from 'express';
// import 'dotenv/config';
// import cors from 'cors';

// const app = express();
// const PORT = 8080;

// app.use(express.json());
// app.use(cors());


// app.listen(PORT,()=>{
//   console.log(`server running on ${PORT}`);
// });

// app.post("/test",async (req,res)=>{
//   const option ={
//     method: "POST",
//     headers:{
//       "Content-Type":"application/json",
//       "Authorization":`Bearer ${process.env.GEMINI_API_KEY}`
//     },
//     body:JSON.stringify({
//       model:"gemini-2.0-flash",
//       messages: [{
//         role:"user",
//         content:req.body.message
//       }]
//     })
//   };

//   try{
//     const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent", options);
//     const data = await response.json();
//     console.log(data);
//     res.send(data);
//   }catch(err){
//     console.log(err);
//   }
// });