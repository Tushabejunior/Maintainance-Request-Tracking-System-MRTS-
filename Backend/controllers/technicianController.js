import pool from "../config/db.js"

export const getAllTechnicians = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM Technicians")
    console.log('FOUND TECHINICIANS')
    res.json(rows)
  } catch (err) {
    console.log('failed to find technicians')
    res.status(500).json({ message: err.message })
  }
}