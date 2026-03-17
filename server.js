const express = require("express")
const cors = require("cors")
const { OpenAI } = require("openai")

const app = express()

app.use(cors())
app.use(express.json())

const openai = new OpenAI({
  apiKey: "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"
})

app.post("/ai", async (req,res)=>{

  try{

    const message = req.body.message

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        {role: "user", content: message}
      ]
    })

    res.json({
      reply: completion.choices[0].message.content
    })

  }catch(err){
    res.json({reply:"error"})
  }

})

app.listen(3000, ()=>{
  console.log("AI Server running on port 3000")
})