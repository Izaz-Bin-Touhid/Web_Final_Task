import PropTypes from 'prop-types'

interface sortControlsProps {
    sortBy: string,
    setSortBy: (value: string) => void
}

export default function SortControls({ sortBy, setSortBy }: sortControlsProps) {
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

SortControls.propTypes = {
    sortBy: PropTypes.string.isRequired,
    setSortBy: PropTypes.func.isRequired
}
