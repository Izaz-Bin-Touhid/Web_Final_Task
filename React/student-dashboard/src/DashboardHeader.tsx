import PropTypes from 'prop-types'
import StatBadge from './StatBadge.tsx'

interface dashboardHeaderProps {
    title: string,
    tagline: string,
    totalStudents: number
}

export default function DashboardHeader({ title, tagline, totalStudents }: dashboardHeaderProps) {
    return (
        <header className="dashboardHeader">
            <h1>{title}</h1>
            <p className="tagline">{tagline}</p>

            <nav className="navBar">
                <a href="#">Home</a>
                <a href="#">Students</a>
                <a href="#">Courses</a>
            </nav>

            <StatBadge label="Total Students" value={totalStudents}></StatBadge>
        </header>
    )
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired,
    totalStudents: PropTypes.number.isRequired
}
