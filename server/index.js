import dotenv from "dotenv"
import express from "express"
import cors from "cors"
import userRouter from "./router/user.routes.js"
import { db } from "./db.js"

dotenv.config()
const app = express()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 3000

//db connection
await db()

app.get("/api/test", (req, res) => {
    res.send("API working");
});
app.use('/api',userRouter)

// app.get('/',)
app.listen(PORT,()=>{
    console.log(`Server is running at ${PORT}`);
    
})