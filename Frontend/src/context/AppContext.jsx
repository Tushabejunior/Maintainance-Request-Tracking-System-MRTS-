import { createContext, useContext, useState, useEffect } from "react"

const AppContext = createContext()
const API = "http://localhost:5000/api"

export function AppProvider({ children }) {
  const [requests, setRequests] = useState([])
  const [assignments, setAssignments] = useState([])
  const [technicians, setTechnicians] = useState([])
  const [currentRole, setCurrentRole] = useState("Admin")
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    fetchRequests()
    fetchAssignments()
    fetchTechnicians()
  }, [])

  async function fetchRequests() {
    const res = await fetch(`${API}/requests`)
    const data = await res.json()
    setRequests(data)
  }

  async function fetchAssignments() {
    const res = await fetch(`${API}/assignments`)
    const data = await res.json()
    setAssignments(data)
  }

  async function fetchTechnicians() {
    const res = await fetch(`${API}/technicians`)
    const data = await res.json()
    setTechnicians(data)
  }

  async function addRequest(title, description, submittedBy) {
    await fetch(`${API}/requests`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, submittedBy }),
    })
    fetchRequests()
  }

  async function assignTechnician(requestID, techID) {
    await fetch(`${API}/assignments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ requestID, techID }),
    })
    fetchRequests()
    fetchAssignments()
  }

  async function markComplete(assignmentID) {
    await fetch(`${API}/assignments/${assignmentID}/complete`, {
      method: "PATCH",
    })
    fetchRequests()
    fetchAssignments()
  }

  return (
    <AppContext.Provider value={{
      requests, assignments, technicians,
      currentRole, setCurrentRole,
      currentUser, setCurrentUser,
      addRequest, assignTechnician, markComplete
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}