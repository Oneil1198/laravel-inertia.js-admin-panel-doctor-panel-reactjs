import { Multiselect } from "multiselect-react-dropdown";

export default function MultiSelectInput({
    label,
    options = [],
    selectedValues = [],
    onChange,
    displayValue = "name",
    placeholder = "Select",
    error,
    required = false,
}) {
    return (
        <div className="mb-4">
            {label && (
                <label className="mb-2 block text-sm font-medium text-gray-700">
                    {label} {required && <span className="text-red-500">*</span>}
                </label>
            )}

            <Multiselect
                options={options}
                selectedValues={selectedValues}
                onSelect={onChange}
                onRemove={onChange}
                displayValue={displayValue}
                placeholder={placeholder}
                style={{
                    chips: { background: "#ec4899" }, // pink
                    searchBox: {
                        border: "1px solid #d1d5db",
                        borderRadius: "8px",
                        padding: "8px",
                        minHeight: "44px",
                    },
                }}
            />

            {error && (
                <p className="mt-1 text-sm text-red-500">{error}</p>
            )}
        </div>
    );
}
