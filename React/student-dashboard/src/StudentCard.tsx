import { useState } from 'react'
import PropTypes from 'prop-types'
import type { courseType } from './App.tsx'
import CourseTag from './CourseTag.tsx'
import StatBadge from './StatBadge.tsx'

interface studentCardProps {
    name: string,
    id: number,
    avatar: string,
    gpa: number,
    major: string,
    courses: courseType[],
    favorite: boolean,
    onToggleFavorite: (id: number) => void
}

export default function StudentCard({ name, id, avatar, gpa, major, courses, favorite, onToggleFavorite }: studentCardProps) {

    let [isFavorite, setIsFavorite] = useState<boolean>(favorite)

    function handleFavorite() {
        setIsFavorite(!isFavorite)
        onToggleFavorite(id)
    }

    return (
        <div className="studentCard">
            <button
                className={(isFavorite) ? ("favBtn active") : ("favBtn")}
                onClick={handleFavorite}
            >
                {(isFavorite) ? ("★") : ("☆")}
            </button>

            <img className="avatar" src={avatar} alt={name}></img>
            <h2>{name}</h2>
            <p>Id: {id}</p>
            <p>Major: {major}</p>

            <div className="badgeRow">
                <StatBadge label="GPA" value={gpa}></StatBadge>
                <StatBadge label="Courses" value={courses.length}></StatBadge>
            </div>

            <div className="tagRow">
                {
                    courses.map((c, index) => (
                        <CourseTag key={index} courseName={c.courseName} color={c.color}></CourseTag>
                    ))
                }
            </div>
        </div>
    )
}

StudentCard.propTypes = {
    name: PropTypes.string.isRequired,
    id: PropTypes.number.isRequired,
    avatar: PropTypes.string.isRequired,
    gpa: PropTypes.number.isRequired,
    major: PropTypes.string.isRequired,
    courses: PropTypes.arrayOf(
        PropTypes.shape({
            courseName: PropTypes.string.isRequired,
            color: PropTypes.string.isRequired
        })
    ).isRequired,
    favorite: PropTypes.bool.isRequired,
    onToggleFavorite: PropTypes.func.isRequired
}
