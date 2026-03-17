const express = require("express")
const cors = require("cors")
const { OpenAI } = require("openai")

const app = express()

app.use(cors())
app.use(express.json())

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
})

app.post("/ai", async (req,res)=>{

  try{

    console.log("Incoming message:", req.body)

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages:[
        {role:"user",content:req.body.message}
      ]
    })

    const reply = completion.choices[0].message.content

    console.log("AI reply:", reply)

    res.json({reply})

  }catch(err){

    console.error("SERVER ERROR:", err)

    res.json({reply:"error"})
  }

})

app.listen(3000, ()=>{
  console.log("AI Server running on port 3000")
})
