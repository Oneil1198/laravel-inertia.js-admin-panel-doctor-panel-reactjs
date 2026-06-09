export default function ToggleSwitch({ value, onChange }) {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => onChange(!value)}
        className={`relative h-6 w-11 rounded-full transition-colors duration-200 ${
          value
            ? "bg-pink-700"
            : "bg-gray-200 dark:bg-white/10"
        }`}
      >
        <div
          className={`absolute top-0 left-0 h-6 w-6 rounded-full bg-white shadow-md transform transition-transform duration-200 ${
            value ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>

      <span className="text-sm font-medium text-gray-700 dark:text-gray-400 select-none">
        {value ? "Active" : "Inactive"}
      </span>
    </div>
  );
}
