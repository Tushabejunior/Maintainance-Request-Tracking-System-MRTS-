import express from "express"
import { getAllAssignments, createAssignment, markComplete } from "../controllers/assignmentController.js"
const router = express.Router()

router.get("/", getAllAssignments)
router.post("/", createAssignment)
router.patch("/:id/complete", markComplete)

export default router