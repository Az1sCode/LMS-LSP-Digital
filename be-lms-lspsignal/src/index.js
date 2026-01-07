import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import bodyParser from "body-parser"
import globalRoutes from "./routes/globalRoutes.js"
import authRoutes from "./routes/authRoutes.js"
import connectDB from "./utils/database.js"
import courseRoutes from "./routes/courseRoutes.js"
import asesiRoutes from "./routes/asesiRoutes.js"
import overviewRoutes from "./routes/overviewRoutes.js"


const app = express()

dotenv.config()

connectDB()

const port = 3000

app.use(cors())
app.use(bodyParser.json())
app.use(express.static('public'))

app.get('/', (req, res) => {
  res.send('Hello World! tes')
})

app.use("/api", globalRoutes)
app.use("/api", authRoutes)
app.use("/api", courseRoutes)
app.use("/api", asesiRoutes)
app.use("/api", overviewRoutes)


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})