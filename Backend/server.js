import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import authRoutes from "./routes/authRoutes.js"
import requestRoutes from "./routes/requestRoutes.js"
import technicianRoutes from "./routes/technicianRoutes.js"
import assignmentRoutes from "./routes/assignmentRoutes.js"

dotenv.config()
const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/auth", authRoutes)
app.use("/api/requests", requestRoutes)
app.use("/api/technicians", technicianRoutes)
app.use("/api/assignments", assignmentRoutes)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))