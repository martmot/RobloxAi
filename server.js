const express = require("express")
const cors = require("cors")
const { OpenAI } = require("openai")

const app = express()

app.use(cors())
app.use(express.json())

const openai = new OpenAI({
  apiKey: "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",
  baseURL: "https://openrouter.ai/api/v1"
})

app.post("/ai", async (req,res)=>{

  try{

    const completion = await openai.chat.completions.create({
      model: "openai/gpt-4o-mini",
      messages:[
        {role:"user", content:req.body.message}
      ]
    })

    res.json({
      reply: completion.choices[0].message.content
    })

  }catch(err){
    console.error(err)
    res.json({reply:"error"})
  }

})

app.listen(3000, ()=>{
  console.log("AI Server running on port 3000")
})
