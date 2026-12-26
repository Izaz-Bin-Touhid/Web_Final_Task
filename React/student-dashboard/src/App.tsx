import { useEffect, useState } from 'react'
import './App.css'
import DashboardHeader from './DashboardHeader.tsx'
import StudentCard from './StudentCard.tsx'
import SearchBar from './SearchBar.tsx'
import SortControls from './SortControls.tsx'

export type courseType = {
    courseName: string,
    color: string
}

export type studentType = {
    name: string,
    id: number,
    avatar: string,
    gpa: number,
    major: string,
    courses: courseType[]
}

const student1: studentType = {
    name: "Rahim Uddin",
    id: 2310001,
    avatar: "/avatars/male1.png",
    gpa: 3.75,
    major: "Computer Science",
    courses: [
        { courseName: "Web Tech", color: "#2563eb" },
        { courseName: "Database", color: "#16a34a" }
    ]
}

const student2: studentType = {
    name: "Karima Akter",
    id: 2310002,
    avatar: "/avatars/female1.png",
    gpa: 3.9,
    major: "Software Engineering",
    courses: [
        { courseName: "Web Tech", color: "#2563eb" },
        { courseName: "OOP", color: "#db2777" },
        { courseName: "Networking", color: "#ea580c" }
    ]
}

const student3: studentType = {
    name: "Tanvir Hasan",
    id: 2310003,
    avatar: "/avatars/male2.png",
    gpa: 3.2,
    major: "Electrical Engineering",
    courses: [
        { courseName: "Circuits", color: "#7c3aed" }
    ]
}

const student4: studentType = {
    name: "Nusrat Jahan",
    id: 2310004,
    avatar: "/avatars/female2.png",
    gpa: 3.55,
    major: "Business Administration",
    courses: [
        { courseName: "Marketing", color: "#0891b2" },
        { courseName: "Accounting", color: "#ca8a04" }
    ]
}

// fake API data
const studentData: studentType[] = [student1, student2, student3, student4]

export default function App() {

    // Task 1: student list + loading
    let [students, setStudents] = useState<studentType[]>([])
    let [loading, setLoading] = useState<boolean>(true)

    useEffect(() => {
        const timer = setTimeout(() => {
            setStudents(studentData)
            setLoading(false)
        }, 1500)

        // cleanup
        return () => clearTimeout(timer)
    }, [])

    // Task 2: search
    let [query, setQuery] = useState<string>("")

    const filteredStudents = students.filter((s) =>
        s.name.toLowerCase().includes(query.toLowerCase()) ||
        s.major.toLowerCase().includes(query.toLowerCase())
    )

    // Task 5: sort
    let [sortBy, setSortBy] = useState<string>("default")

    const sortedStudents = [...filteredStudents]

    if (sortBy === "name") {
        sortedStudents.sort((a, b) => a.name.localeCompare(b.name))
    }
    else if (sortBy === "gpa") {
        sortedStudents.sort((a, b) => b.gpa - a.gpa)
    }

    // Task 3: favorites (state lifted to App)
    let [favoriteIds, setFavoriteIds] = useState<number[]>([])

    function toggleFavorite(id: number) {
        if (favoriteIds.includes(id)) {
            setFavoriteIds(favoriteIds.filter((f) => f !== id))
        }
        else {
            setFavoriteIds([...favoriteIds, id])
        }
    }

    // Task 4: browser tab title
    useEffect(() => {
        document.title = `Dashboard — ${filteredStudents.length} Students`
    }, [filteredStudents.length])

    return (
        <div className="app">
            <DashboardHeader
                title="Student Dashboard"
                tagline="All students at a glance"
                totalStudents={students.length}
                favoriteCount={favoriteIds.length}
            ></DashboardHeader>

            <div className="controls">
                <SearchBar query={query} setQuery={setQuery}></SearchBar>
                <SortControls sortBy={sortBy} setSortBy={setSortBy}></SortControls>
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
                                    favorite={favoriteIds.includes(s.id)}
                                    onToggleFavorite={toggleFavorite}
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
    )
}
