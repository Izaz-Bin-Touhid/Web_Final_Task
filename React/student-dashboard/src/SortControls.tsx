import { useContext } from 'react'
import { StudentContext } from './StudentContext.tsx'

export default function SortControls() {

    const { sortBy, setSortBy } = useContext(StudentContext)

    return (
        <div className="sortControls">
            <span>Sort by:</span>

            <button
                className={(sortBy === "name") ? ("sortBtn active") : ("sortBtn")}
                onClick={() => setSortBy("name")}
            >Name (A–Z)</button>

            <button
                className={(sortBy === "gpa") ? ("sortBtn active") : ("sortBtn")}
                onClick={() => setSortBy("gpa")}
            >GPA (High–Low)</button>

            <button
                className={(sortBy === "default") ? ("sortBtn active") : ("sortBtn")}
                onClick={() => setSortBy("default")}
            >Default</button>
        </div>
    )
}
