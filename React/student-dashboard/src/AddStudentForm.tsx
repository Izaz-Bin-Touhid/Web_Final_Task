import { useContext, useEffect, useState } from 'react'
import { StudentContext } from './StudentContext.tsx'
import type { studentType } from './StudentContext.tsx'

export type FormData = {
    name: string,
    id: string,
    major: string,
    gpa: string,
    courses: string
}

export type ErrorData = {
    name?: string,
    id?: string,
    major?: string,
    gpa?: string
}

export default function AddStudentForm() {

    const { students, addStudent } = useContext(StudentContext)

    let [formData, setFormData] = useState<FormData>({
        name: "",
        id: "",
        major: "",
        gpa: "",
        courses: ""
    })

    let [errorData, setErrorData] = useState<ErrorData>({})
    let [successMsg, setSuccessMsg] = useState<string>("")

    // success message 3 second pore nije theke chole jabe
    useEffect(() => {
        if (successMsg === "") {
            return
        }

        const timer = setTimeout(() => {
            setSuccessMsg("")
        }, 3000)

        return () => clearTimeout(timer)
    }, [successMsg])

    const Validate = () => {

        const errorObj: ErrorData = {}

        if (formData.name.trim().length == 0) {
            errorObj.name = "Name is required"
        }

        if (formData.id.trim().length == 0) {
            errorObj.id = "Student ID is required"
        }
        else if (isNaN(Number(formData.id))) {
            errorObj.id = "Student ID must be numeric"
        }
        else if (students.some((s) => s.id === Number(formData.id))) {
            errorObj.id = "Student ID already exists"
        }

        if (formData.major.trim().length == 0) {
            errorObj.major = "Major is required"
        }

        if (formData.gpa.trim().length == 0) {
            errorObj.gpa = "GPA is required"
        }
        else if (Number(formData.gpa) < 0 || Number(formData.gpa) > 4) {
            errorObj.gpa = "GPA must be between 0 and 4.0"
        }

        setErrorData(errorObj)

        return Object.keys(errorObj).length === 0;
    }

    const resetForm = () => {
        setFormData({
            name: "",
            id: "",
            major: "",
            gpa: "",
            courses: ""
        })
        setErrorData({})
    }

    const submitData = () => {

        // "Web Tech, OOP" -> ["Web Tech", "OOP"]
        const courseNames = formData.courses.split(",")
            .map((c) => c.trim())
            .filter((c) => c.length > 0)

        const newStudent: studentType = {
            name: formData.name.trim(),
            id: Number(formData.id),
            avatar: "/avatars/default.svg",
            gpa: Number(formData.gpa),
            major: formData.major.trim(),
            courses: courseNames.map((c) => ({ courseName: c, color: "#2563eb" }))
        }

        addStudent(newStudent)
        resetForm()
        setSuccessMsg("Student added successfully")
    }

    return (
        <div className="formCard">
            <h2>Add New Student</h2>

            <form onSubmit={(e) => {
                e.preventDefault()

                if (Validate()) {
                    submitData()
                }
            }}>

                <div className="formRow">
                    <label>Full Name:</label>
                    <input type="text" id="name" value={formData.name} onChange={(e) => {
                        setFormData(
                            {
                                ...formData,
                                name: e.target.value
                            }
                        )
                    }}></input>
                    {
                        (errorData.name) ? (<p className="errorText">{errorData.name}</p>) : ("")
                    }
                </div>

                <div className="formRow">
                    <label>Student ID:</label>
                    <input type="text" id="id" value={formData.id} onChange={(e) => {
                        setFormData(
                            {
                                ...formData,
                                id: e.target.value
                            }
                        )
                    }}></input>
                    {
                        (errorData.id) ? (<p className="errorText">{errorData.id}</p>) : ("")
                    }
                </div>

                <div className="formRow">
                    <label>Major:</label>
                    <input type="text" id="major" value={formData.major} onChange={(e) => {
                        setFormData(
                            {
                                ...formData,
                                major: e.target.value
                            }
                        )
                    }}></input>
                    {
                        (errorData.major) ? (<p className="errorText">{errorData.major}</p>) : ("")
                    }
                </div>

                <div className="formRow">
                    <label>GPA:</label>
                    <input type="number" step="0.01" id="gpa" value={formData.gpa} onChange={(e) => {
                        setFormData(
                            {
                                ...formData,
                                gpa: e.target.value
                            }
                        )
                    }}></input>
                    {
                        (errorData.gpa) ? (<p className="errorText">{errorData.gpa}</p>) : ("")
                    }
                </div>

                <div className="formRow">
                    <label>Courses (comma-separated):</label>
                    <input type="text" id="courses" placeholder="Web Tech, OOP" value={formData.courses} onChange={(e) => {
                        setFormData(
                            {
                                ...formData,
                                courses: e.target.value
                            }
                        )
                    }}></input>
                </div>

                <input className="submitBtn" type="submit" value="Add Student"></input>
                <input className="resetBtn" type="reset" value="Reset" onClick={() => {
                    resetForm()
                    setSuccessMsg("")
                }}></input>
            </form>

            {
                (successMsg) ? (<p className="successMsg">{successMsg}</p>) : ("")
            }
        </div>
    )
}
