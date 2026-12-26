import './App.css'
import DashboardHeader from './DashboardHeader.tsx'
import StudentCard from './StudentCard.tsx'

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

const students: studentType[] = [student1, student2, student3, student4]

export default function App() {
    return (
        <div className="app">
            <DashboardHeader
                title="Student Dashboard"
                tagline="All students at a glance"
                totalStudents={students.length}
            ></DashboardHeader>

            <div className="cardGrid">
                {
                    students.map((s) => (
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
        </div>
    )
}
