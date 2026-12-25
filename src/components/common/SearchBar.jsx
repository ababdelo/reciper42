
import { RiSearchLine } from "@remixicon/react"

export default function SearchBar({ value, onChange }) {
    return (
        <div className="searchBar" role="search">
            <RiSearchLine className="icon" aria-hidden="true" />
            <input
                type="search"
                aria-label="Search recipes"
                placeholder="Search for a recipe by name or ingredient..."
                value={value}
                onChange={onChange}
            />
        </div>
    )
}
