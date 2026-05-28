export const users = [
  { UserId: 1, UserName: "admin", Role: "Admin" },
  { UserId: 2, UserName: "simi", Role: "User" },
  { UserId: 3, UserName: "ange", Role: "User" },
];

export const technicians = [
  { TechID: 1, Name: "Manzi John", Specialty: "Electrical" },
  { TechID: 2, Name: "Ineza Larissa", Specialty: "Plumbing" },
  { TechID: 3, Name: "igihozo Yvette", Specialty: "HVAC" },
  { TechID: 4, Name: "Tushabe Junior", Specialty: "General Maintenance" },
];

export const initialRequests = [
  { RequestID: 1, Title: "AC Not Cooling Room 5", Description: "HVAC unit stopped working since Monday", SubmittedBy: 2, Status: "Completed", DateSubmitted: "2025-04-10" },
  { RequestID: 2, Title: "Leaking Pipe in Lab B", Description: "Water dripping from ceiling pipe", SubmittedBy: 3, Status: "In Progress", DateSubmitted: "2025-04-14" },
  { RequestID: 3, Title: "Broken Light Fixture", Description: "Hallway light on 2nd floor is out", SubmittedBy: 2, Status: "Pending", DateSubmitted: "2025-04-17" },
  { RequestID: 4, Title: "Power Outlet Not Working", Description: "3 outlets in conference room B dead", SubmittedBy: 3, Status: "Pending", DateSubmitted: "2025-04-18" },
];

export const initialAssignments = [
  { AssignmentID: 1, RequestID: 1, TechID: 3, DateAssigned: "2025-04-11", Completed: true },
  { AssignmentID: 2, RequestID: 2, TechID: 2, DateAssigned: "2025-04-15", Completed: false },
];  