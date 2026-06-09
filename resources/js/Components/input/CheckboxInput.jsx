export default function CheckboxInput({
    label,
    checked = false,
    onChange,
    description,
}) {
    return (
        <div className="rounded-xl border border-gray-200 bg-white">
            {label && (
                <div className="border-b px-6 py-4">
                    <h3 className="text-sm font-semibold text-gray-800">
                        {label}
                    </h3>
                </div>
            )}

            <div className="px-6 py-4">
                <label className="flex items-center gap-3 text-sm text-gray-700 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => onChange(e.target.checked)}
                        className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span>{description}</span>
                </label>
            </div>
        </div>
    );
}
