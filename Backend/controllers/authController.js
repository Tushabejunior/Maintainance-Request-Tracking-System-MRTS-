import pool from "../config/db.js"

export const login = async (req, res) => {
  const { username, password } = req.body
  try {
    const [rows] = await pool.query(
      "SELECT * FROM Users WHERE UserName = ? AND Password = ?",
      [username, password]
    )
    if (rows.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" })
    }
    const user = rows[0]
    res.json({ user })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}