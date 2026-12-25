
import FilterItem from "./FilterItem"

export default function Filters({ filters = [] }) {
  return (
    <div className="recipeFilters" role="group" aria-label="Recipe filters">
      {filters.map(filter => (
        <FilterItem
          key={filter.label}
          label={filter.label}
          allLabel={filter.allLabel}
          items={filter.items}
          value={filter.value}
          onChange={filter.onChange}
        />
      ))}
    </div>
  )
}
