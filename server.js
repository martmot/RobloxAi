const express = require("express")
const cors = require("cors")
const { GoogleGenerativeAI } = require("@google/generative-ai")

const app = express()

app.use(cors())
app.use(express.json())

const genAI = new GoogleGenerativeAI(process.env.AIzaSyChRIKzbedaBWMH3pamFwnvQRh9DqK0GfA)

app.post("/ai", async (req, res) => {

  try {

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" })

    const result = await model.generateContent(req.body.message)

    const response = await result.response
    const text = response.text()

    res.json({
      reply: text
    })

  } catch (err) {

    console.error("Gemini Error:", err)

    res.json({
      reply: "error"
    })

  }

})

app.listen(3000, () => {
  console.log("AI Server running on port 3000")
})
