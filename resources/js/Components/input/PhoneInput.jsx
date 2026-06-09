// resources/js/Components/input/PhoneInput.jsx

import { useEffect, useRef } from "react";
import intlTelInput from "intl-tel-input";
import "intl-tel-input/build/css/intlTelInput.css";

export default function PhoneInput({ value, dialCode, onChange, error }) {
    const inputRef = useRef(null);
    const itiRef   = useRef(null);
    useEffect(() => {
        itiRef.current = intlTelInput(inputRef.current, {
            utilsScript: "https://cdn.jsdelivr.net/npm/intl-tel-input@23/build/js/utils.js",
            initialCountry: "in",
            separateDialCode: true,
            preferredCountries: ["in", "us", "gb"],
            value
        });

        const iti = itiRef.current;



        const handleChange = () => {
            onChange({
                phone:        inputRef.current.value,
                full_number:  iti.getNumber(),
                country_code: iti.getSelectedCountryData().iso2,
                dial_code:    iti.getSelectedCountryData().dialCode,
            });
        };

        inputRef.current.addEventListener("input",         handleChange);
        inputRef.current.addEventListener("countrychange", handleChange);

        return () => {
            itiRef.current?.destroy();
        };
    }, []); // ← runs once on mount, which is correct

    return (
        <input
            ref={inputRef}
            type="tel"
            className="dark:bg-dark-900 shadow-theme-xs focus:border-brand-300 focus:ring-brand-500/10 dark:focus:border-brand-800 h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm text-gray-800 placeholder:text-gray-400 focus:ring-3 focus:outline-hidden dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30"
        />
    );
}