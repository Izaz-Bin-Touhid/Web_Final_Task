import { useContext } from 'react'
import PropTypes from 'prop-types'
import StatBadge from './StatBadge.tsx'
import { ThemeContext } from './ThemeContext.tsx'

interface dashboardHeaderProps {
    title: string,
    tagline: string,
    totalStudents: number,
    favoriteCount: number
}

export default function DashboardHeader({ title, tagline, totalStudents, favoriteCount }: dashboardHeaderProps) {

    const { theme, toggleTheme } = useContext(ThemeContext)

    return (
        <header className="dashboardHeader">
            <button className="themeBtn" onClick={toggleTheme}>
                {(theme === "light") ? ("🌙 Dark Mode") : ("☀️ Light Mode")}
            </button>

            <h1>{title}</h1>
            <p className="tagline">{tagline}</p>

            <nav className="navBar">
                <a href="#">Home</a>
                <a href="#">Students</a>
                <a href="#">Courses</a>
            </nav>

            <div className="badgeRow headerBadges">
                <StatBadge label="Total Students" value={totalStudents}></StatBadge>
                <StatBadge label="Favorites" value={favoriteCount}></StatBadge>
            </div>
        </header>
    )
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired,
    totalStudents: PropTypes.number.isRequired,
    favoriteCount: PropTypes.number.isRequired
}
