import { createContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import PropTypes from 'prop-types'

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

type studentContextType = {
    students: studentType[],
    loading: boolean,
    query: string,
    setQuery: (value: string) => void,
    sortBy: string,
    setSortBy: (value: string) => void,
    favoriteIds: number[],
    toggleFavorite: (id: number) => void,
    addStudent: (student: studentType) => void,
    removeStudent: (id: number) => void
}

export const StudentContext = createContext<studentContextType>({} as studentContextType)

interface studentProviderProps {
    children: ReactNode
}

export default function StudentProvider({ children }: studentProviderProps) {

    let [students, setStudents] = useState<studentType[]>([])
    let [loading, setLoading] = useState<boolean>(true)
    let [query, setQuery] = useState<string>("")
    let [sortBy, setSortBy] = useState<string>("default")
    let [favoriteIds, setFavoriteIds] = useState<number[]>([])

    // load: localStorage e thakle oikhan theke, na thakle fake API data
    useEffect(() => {
        const timer = setTimeout(() => {
            const saved = localStorage.getItem("students")

            if (saved) {
                const savedStudents: studentType[] = JSON.parse(saved)
                setStudents(savedStudents)
            }
            else {
                setStudents(studentData)
            }

            setLoading(false)
        }, 1500)

        return () => clearTimeout(timer)
    }, [])

    // save: student list bodlale localStorage e rakho
    useEffect(() => {
        if (!loading) {
            localStorage.setItem("students", JSON.stringify(students))
        }
    }, [students, loading])

    function toggleFavorite(id: number) {
        if (favoriteIds.includes(id)) {
            setFavoriteIds(favoriteIds.filter((f) => f !== id))
        }
        else {
            setFavoriteIds([...favoriteIds, id])
        }
    }

    function addStudent(student: studentType) {
        setStudents([...students, student])
    }

    function removeStudent(id: number) {
        setStudents(students.filter((s) => s.id !== id))
        setFavoriteIds(favoriteIds.filter((f) => f !== id))
    }

    return (
        <StudentContext.Provider value={{
            students,
            loading,
            query,
            setQuery,
            sortBy,
            setSortBy,
            favoriteIds,
            toggleFavorite,
            addStudent,
            removeStudent
        }}>
            {children}
        </StudentContext.Provider>
    )
}

StudentProvider.propTypes = {
    children: PropTypes.node.isRequired
}
