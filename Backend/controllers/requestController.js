import pool from "../config/db.js"

export const getAllRequests = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT r.*, u.UserName 
      FROM Requests r 
      JOIN Users u ON r.SubmittedBy = u.UserId
    `)
    console.log('Requests found')
    res.json(rows)
  } catch (err) {
    console.log('failed to get requests')
    res.status(500).json({ message: err.message })
  }
}

export const createRequest = async (req, res) => {
  const { title, description, submittedBy } = req.body
  try {
    const [result] = await pool.query(
      "INSERT INTO Requests (Title, Description, SubmittedBy) VALUES (?, ?, ?)",
      [title, description, submittedBy]
    )
    res.status(201).json({ requestID: result.insertId, message: "Request created" })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export const updateRequestStatus = async (req, res) => {
  const { id } = req.params
  const { status } = req.body
  try {
    await pool.query("UPDATE Requests SET Status = ? WHERE RequestID = ?", [status, id])
    res.json({ message: "Status updated" })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}