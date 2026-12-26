import { useContext, useEffect } from 'react'
import './App.css'
import DashboardHeader from './DashboardHeader.tsx'
import StudentCard from './StudentCard.tsx'
import SearchBar from './SearchBar.tsx'
import SortControls from './SortControls.tsx'
import AddStudentForm from './AddStudentForm.tsx'
import { ThemeContext } from './ThemeContext.tsx'
import { StudentContext } from './StudentContext.tsx'

export default function App() {

    const { theme } = useContext(ThemeContext)
    const { students, loading, query, sortBy, favoriteIds } = useContext(StudentContext)

    // search
    const filteredStudents = students.filter((s) =>
        s.name.toLowerCase().includes(query.toLowerCase()) ||
        s.major.toLowerCase().includes(query.toLowerCase())
    )

    // sort
    const sortedStudents = [...filteredStudents]

    if (sortBy === "name") {
        sortedStudents.sort((a, b) => a.name.localeCompare(b.name))
    }
    else if (sortBy === "gpa") {
        sortedStudents.sort((a, b) => b.gpa - a.gpa)
    }

    // browser tab title
    useEffect(() => {
        document.title = `Dashboard — ${filteredStudents.length} Students`
    }, [filteredStudents.length])

    return (
        <div className={(theme === "dark") ? ("page dark") : ("page")}>
            <div className="app">
                <DashboardHeader
                    title="Student Dashboard"
                    tagline="All students at a glance"
                    totalStudents={students.length}
                    favoriteCount={favoriteIds.length}
                ></DashboardHeader>

                <AddStudentForm></AddStudentForm>

                <div className="controls">
                    <SearchBar></SearchBar>
                    <SortControls></SortControls>
                </div>

                {
                    (loading) ? (
                        <div className="loading">
                            <div className="spinner"></div>
                            <p>Loading students...</p>
                        </div>
                    ) : (
                        <div className="cardGrid">
                            {
                                sortedStudents.map((s) => (
                                    <StudentCard
                                        key={s.id}
                                        name={s.name}
                                        id={s.id}
                                        avatar={s.avatar}
                                        gpa={s.gpa}
                                        major={s.major}
                                        courses={s.courses}
                                    ></StudentCard>
                                ))
                            }
                        </div>
                    )
                }

                {
                    (!loading && sortedStudents.length === 0) ? (<p className="noResult">No students found</p>) : ("")
                }
            </div>
        </div>
    )
}
