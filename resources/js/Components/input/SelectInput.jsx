export default function SelectInput({
  label,
  options = [],
  value = "",
  onChange,
  placeholder = "Select Option",
  error = null,
}) {
  return (
    <div className="mb-4">
      {label && (
        <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-400">
          {label}
        </label>
      )}

      <div className="relative z-20 bg-transparent">
        <select
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          className={`dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 
          focus:ring-brand-500/10 h-11 w-full appearance-none rounded-lg 
          border bg-transparent px-4 py-2.5 pr-11 text-sm focus:ring-3 
          focus:outline-none dark:border-gray-700 dark:bg-gray-900 
          dark:text-white/90 ${
            value ? "text-gray-800 dark:text-white/90" : "text-gray-400"
          } ${error ? "border-red-500" : "border-gray-300"}`}
        >
          <option value="">{placeholder}</option>

          {options.map((option) => (
            <option key={option.id} value={option.id}>
              {option.name}
            </option>
          ))}
        </select>

        {/* Dropdown Icon */}
        <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-gray-500 dark:text-gray-400">
          <svg
            className="stroke-current"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M4.79175 7.396L10.0001 12.6043L15.2084 7.396"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>

      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}
