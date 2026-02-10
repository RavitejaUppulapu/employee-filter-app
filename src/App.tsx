import { useState } from 'react'
import './App.css'

interface Employee {
  id: number
  name: string
  department: string
  email: string
}

const employees: Employee[] = [
  { id: 1, name: 'John Doe', department: 'Engineering', email: 'john.doe@company.com' },
  { id: 2, name: 'Jane Smith', department: 'Marketing', email: 'jane.smith@company.com' },
  { id: 3, name: 'Bob Johnson', department: 'Engineering', email: 'bob.johnson@company.com' },
  { id: 4, name: 'Alice Williams', department: 'HR', email: 'alice.williams@company.com' },
  { id: 5, name: 'Charlie Brown', department: 'Marketing', email: 'charlie.brown@company.com' },
  { id: 6, name: 'Diana Prince', department: 'Engineering', email: 'diana.prince@company.com' },
  { id: 7, name: 'Edward Davis', department: 'Sales', email: 'edward.davis@company.com' },
  { id: 8, name: 'Fiona Miller', department: 'HR', email: 'fiona.miller@company.com' },
]

function App() {
  const [selectedDepartment, setSelectedDepartment] = useState<string>('All')

  const departments = ['All', ...Array.from(new Set(employees.map(emp => emp.department)))]

  const filteredEmployees = selectedDepartment === 'All'
    ? employees
    : employees.filter(emp => emp.department === selectedDepartment)

  return (
    <div className="app">
      <h1>Employee Directory</h1>
      <div className="filter-section">
        <label htmlFor="department-filter">Filter by Department:</label>
        <select
          id="department-filter"
          value={selectedDepartment}
          onChange={(e) => setSelectedDepartment(e.target.value)}
        >
          {departments.map(dept => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
      </div>
      <div className="employee-list">
        {filteredEmployees.length > 0 ? (
          filteredEmployees.map(employee => (
            <div key={employee.id} className="employee-card">
              <h3>{employee.name}</h3>
              <p className="department">{employee.department}</p>
              <p className="email">{employee.email}</p>
            </div>
          ))
        ) : (
          <p>No employees found in this department.</p>
        )}
      </div>
    </div>
  )
}

export default App

