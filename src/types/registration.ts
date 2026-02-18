export type Step1Fields = {
	birthdate: string;
	zip: string;
};

export type Step1Errors = Partial<Record<keyof Step1Fields, string>>;

export type Step2Fields = {
	email: string;
	password: string;
	confirmPassword: string;
	optInMarketing: boolean;
	agreePrivacy: boolean;
};

export type Step2Errors = Partial<Record<keyof Step2Fields, string>>;

export type PasswordStrength = "weak" | "fair" | "strong" | "very-strong";
