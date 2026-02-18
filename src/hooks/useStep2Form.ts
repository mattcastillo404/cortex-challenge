import { useState } from "react";
import type { Step2Errors, Step2Fields } from "@/types/registration";
import { validateStep2 } from "@/utils/validation";

const SUBMIT_ONLY_FIELDS: (keyof Step2Fields)[] = [
	"confirmPassword",
	"agreePrivacy",
];

export function useStep2Form() {
	const [fields, setFields] = useState<Step2Fields>({
		email: "",
		password: "",
		confirmPassword: "",
		optInMarketing: false,
		agreePrivacy: false,
	});
	const [errors, setErrors] = useState<Step2Errors>({});
	const [touched, setTouched] = useState<
		Partial<Record<keyof Step2Fields, boolean>>
	>({});
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirm, setShowConfirm] = useState(false);
	const [submitted, setSubmitted] = useState(false);
	const [submitAttempted, setSubmitAttempted] = useState(false);

	function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
		const { name, value } = e.target as {
			name: keyof Step2Fields;
			value: string;
		};
		const updated = { ...fields, [name]: value };
		setFields(updated);
		if (
			touched[name] &&
			(submitAttempted || !SUBMIT_ONLY_FIELDS.includes(name))
		) {
			const allErrors = validateStep2(updated);
			setErrors((prev) => ({ ...prev, [name]: allErrors[name] }));
		}
	}

	function handleBlur(e: React.FocusEvent<HTMLInputElement>) {
		const { name } = e.target as { name: keyof Step2Fields };
		if (SUBMIT_ONLY_FIELDS.includes(name) && !submitAttempted) return;
		setTouched((prev) => ({ ...prev, [name]: true }));
		const allErrors = validateStep2({ ...fields, [name]: e.target.value });
		setErrors((prev) => ({ ...prev, [name]: allErrors[name] }));
	}

	function handleCheckboxChange(name: keyof Step2Fields, checked: boolean) {
		const updated = { ...fields, [name]: checked };
		setFields(updated);
		if (
			touched[name] &&
			(submitAttempted || !SUBMIT_ONLY_FIELDS.includes(name))
		) {
			const allErrors = validateStep2(updated);
			setErrors((prev) => ({ ...prev, [name]: allErrors[name] }));
		}
	}

	function handleAgreePrivacyChange(checked: boolean) {
		handleCheckboxChange("agreePrivacy", checked);
		setTouched((prev) => ({ ...prev, agreePrivacy: true }));
	}

	function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		setSubmitAttempted(true);
		setTouched({
			email: true,
			password: true,
			confirmPassword: true,
			agreePrivacy: true,
		});
		const newErrors = validateStep2(fields);
		setErrors(newErrors);
		if (Object.keys(newErrors).length === 0) {
			setSubmitted(true);
		}
	}

	return {
		fields,
		errors,
		showPassword,
		showConfirm,
		submitted,
		setShowPassword,
		setShowConfirm,
		handleChange,
		handleBlur,
		handleCheckboxChange,
		handleAgreePrivacyChange,
		handleSubmit,
	};
}
