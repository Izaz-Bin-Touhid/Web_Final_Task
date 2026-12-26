import PropTypes from 'prop-types'

interface searchBarProps {
    query: string,
    setQuery: (value: string) => void
}

export default function SearchBar({ query, setQuery }: searchBarProps) {
    return (
        <input
            className="searchBar"
            type="text"
            placeholder="Search by name or major..."
            value={query}
            onChange={(e) => {
                setQuery(e.target.value)
            }}
        ></input>
    )
}

SearchBar.propTypes = {
    query: PropTypes.string.isRequired,
    setQuery: PropTypes.func.isRequired
}
