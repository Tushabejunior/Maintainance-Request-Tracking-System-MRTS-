import pool from "../config/db.js"

export const getAllAssignments = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT a.*, r.Title AS RequestTitle, t.Name AS TechName
      FROM Assignments a
      JOIN Requests r ON a.RequestID = r.RequestID
      JOIN Technicians t ON a.TechID = t.TechID
    `)
    console.log('All assignments are found');
    res.json(rows)
  } catch (err) {
    console.log('failed to find assignments')
    res.status(500).json({ message: err.message })
  }
}

export const createAssignment = async (req, res) => {
  const { requestID, techID } = req.body
  try {
    const [result] = await pool.query(
      "INSERT INTO Assignments (RequestID, TechID) VALUES (?, ?)",
      [requestID, techID]
    )
    await pool.query(
      "UPDATE Requests SET Status = 'In Progress' WHERE RequestID = ?",
      [requestID]
    )
    res.status(201).json({ assignmentID: result.insertId, message: "Assigned successfully" })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export const markComplete = async (req, res) => {
  const { id } = req.params
  try {
    const [assignment] = await pool.query(
      "SELECT RequestID FROM Assignments WHERE AssignmentID = ?", [id]
    )
    await pool.query(
      "UPDATE Assignments SET Completed = TRUE WHERE AssignmentID = ?", [id]
    )
    await pool.query(
      "UPDATE Requests SET Status = 'Completed' WHERE RequestID = ?",
      [assignment[0].RequestID]
    )
    res.json({ message: "Marked as completed" })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}