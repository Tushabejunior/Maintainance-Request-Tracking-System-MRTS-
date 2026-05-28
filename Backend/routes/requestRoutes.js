import express from "express"
import { getAllRequests, createRequest, updateRequestStatus } from "../controllers/requestController.js"
const router = express.Router()

router.get("/", getAllRequests)
router.post("/", createRequest)
router.patch("/:id/status", updateRequestStatus)

export default router