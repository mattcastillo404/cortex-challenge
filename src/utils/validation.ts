import type {
	PasswordStrength,
	Step1Errors,
	Step1Fields,
	Step2Errors,
	Step2Fields,
} from "@/types/registration";

export function validateStep1(fields: Step1Fields): Step1Errors {
	const errors: Step1Errors = {};
	if (!fields.birthdate) {
		errors.birthdate = "Date of birth is required.";
	} else {
		const dob = new Date(fields.birthdate + "T00:00:00");
		const cutoff = new Date();
		cutoff.setFullYear(cutoff.getFullYear() - 18);
		if (dob > cutoff) {
			errors.birthdate = "You must be at least 18 years old to apply.";
		}
	}
	if (!fields.zip) {
		errors.zip = "ZIP code is required.";
	} else if (!/^\d{5}$/.test(fields.zip)) {
		errors.zip = "ZIP code must be exactly 5 digits.";
	}
	return errors;
}

export function validateStep2(fields: Step2Fields): Step2Errors {
	const errors: Step2Errors = {};
	if (!fields.email) {
		errors.email = "Email is required.";
	} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
		errors.email = "Please enter a valid email address.";
	}
	if (!fields.password) {
		errors.password = "Password is required.";
	} else if (fields.password.length < 8) {
		errors.password = "Password must be at least 8 characters.";
	}
	if (!fields.confirmPassword) {
		errors.confirmPassword = "Please confirm your password.";
	} else if (fields.confirmPassword !== fields.password) {
		errors.confirmPassword = "Passwords do not match.";
	}
	if (!fields.agreePrivacy) {
		errors.agreePrivacy = "You must agree to the privacy policy to continue.";
	}
	return errors;
}

export function getPasswordStrength(password: string): PasswordStrength | null {
	if (!password) return null;
	const hasUpper = /[A-Z]/.test(password);
	const hasLower = /[a-z]/.test(password);
	const hasNumber = /\d/.test(password);
	const hasSymbol = /[^A-Za-z0-9]/.test(password);
	const score = [
		password.length >= 8,
		password.length >= 12,
		hasUpper && hasLower,
		hasNumber,
		hasSymbol,
	].filter(Boolean).length;
	if (score <= 2) return "weak";
	if (score === 3) return "fair";
	if (score === 4) return "strong";
	return "very-strong";
}

export const strengthConfig: Record<
	PasswordStrength,
	{ label: string; segments: number; color: string }
> = {
	weak: { label: "Weak", segments: 1, color: "bg-red-500" },
	fair: { label: "Fair", segments: 2, color: "bg-orange-400" },
	strong: { label: "Strong", segments: 3, color: "bg-yellow-400" },
	"very-strong": { label: "Very Strong", segments: 4, color: "bg-green-500" },
};
