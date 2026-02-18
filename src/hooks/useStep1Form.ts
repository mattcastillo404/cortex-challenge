import { useState } from "react";
import type { Step1Errors, Step1Fields } from "@/types/registration";
import { validateStep1 } from "@/utils/validation";

export function useStep1Form(onNext: () => void) {
	const [fields, setFields] = useState<Step1Fields>({
		birthdate: "",
		zip: "",
	});
	const [errors, setErrors] = useState<Step1Errors>({});
	const [touched, setTouched] = useState<
		Partial<Record<keyof Step1Fields, boolean>>
	>({});
	const [calendarOpen, setCalendarOpen] = useState(false);
	const [birthdateInput, setBirthdateInput] = useState("");

	function handleBirthdateInputChange(e: React.ChangeEvent<HTMLInputElement>) {
		const digits = e.target.value.replace(/\D/g, "").slice(0, 8);
		let formatted = digits;
		if (digits.length > 4) {
			formatted = `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
		} else if (digits.length > 2) {
			formatted = `${digits.slice(0, 2)}/${digits.slice(2)}`;
		}
		setBirthdateInput(formatted);
		const match = formatted.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
		if (match) {
			const iso = `${match[3]}-${match[1]}-${match[2]}`;
			setFields((prev) => ({ ...prev, birthdate: iso }));
			if (touched.birthdate) {
				const allErrors = validateStep1({ ...fields, birthdate: iso });
				setErrors((prev) => ({ ...prev, birthdate: allErrors.birthdate }));
			}
		} else {
			setFields((prev) => ({ ...prev, birthdate: "" }));
		}
	}

	function handleBirthdateBlur() {
		setTouched((prev) => ({ ...prev, birthdate: true }));
		const allErrors = validateStep1(fields);
		setErrors((prev) => ({ ...prev, birthdate: allErrors.birthdate }));
	}

	function handleCalendarSelect(date: Date | undefined) {
		const iso = date ? date.toLocaleDateString("en-CA") : "";
		const display = date
			? date.toLocaleDateString("en-US", {
					month: "2-digit",
					day: "2-digit",
					year: "numeric",
				})
			: "";
		setFields((prev) => ({ ...prev, birthdate: iso }));
		setBirthdateInput(display);
		if (touched.birthdate) {
			const allErrors = validateStep1({ ...fields, birthdate: iso });
			setErrors((prev) => ({ ...prev, birthdate: allErrors.birthdate }));
		}
		setCalendarOpen(false);
	}

	function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
		const { name, value } = e.target;
		const updated = { ...fields, [name]: value };
		setFields(updated);
		if (touched[name as keyof Step1Fields]) {
			setErrors(validateStep1(updated));
		}
	}

	function handleBlur(e: React.FocusEvent<HTMLInputElement>) {
		const { name } = e.target as { name: keyof Step1Fields };
		setTouched((prev) => ({ ...prev, [name]: true }));
		const allErrors = validateStep1({ ...fields, [name]: e.target.value });
		setErrors((prev) => ({ ...prev, [name]: allErrors[name] }));
	}

	function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		setTouched({ birthdate: true, zip: true });
		const newErrors = validateStep1(fields);
		setErrors(newErrors);
		if (Object.keys(newErrors).length === 0) {
			onNext();
		}
	}

	return {
		fields,
		errors,
		birthdateInput,
		calendarOpen,
		setCalendarOpen,
		handleBirthdateInputChange,
		handleBirthdateBlur,
		handleCalendarSelect,
		handleChange,
		handleBlur,
		handleSubmit,
	};
}
