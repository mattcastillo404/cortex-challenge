import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { PasswordInput } from "@/components/PasswordInput";
import { PasswordStrengthMeter } from "@/components/PasswordStrengthMeter";
import {
	GoogleIcon,
	GitHubIcon,
	FacebookIcon,
	TwitterIcon,
} from "@/components/icons/SocialIcons";
import { getPasswordStrength } from "@/utils/validation";
import type { useStep2Form } from "@/hooks/useStep2Form";

type Step2FormProps = ReturnType<typeof useStep2Form> & {
	onBack: () => void;
};

const SOCIAL_PROVIDERS = [
	{ label: "Google", Icon: GoogleIcon },
	{ label: "GitHub", Icon: GitHubIcon },
	{ label: "Facebook", Icon: FacebookIcon },
	{ label: "Twitter", Icon: TwitterIcon },
] as const;

export function Step2Form({
	fields,
	errors,
	showPassword,
	showConfirm,
	setShowPassword,
	setShowConfirm,
	handleChange,
	handleBlur,
	handleCheckboxChange,
	handleAgreePrivacyChange,
	handleSubmit,
	onBack,
}: Step2FormProps) {
	const strength = getPasswordStrength(fields.password);

	return (
		<motion.div
			className="w-full text-left"
			initial={{ opacity: 0, x: 40 }}
			animate={{ opacity: 1, x: 0 }}
			transition={{ duration: 0.35, ease: "easeOut" }}
		>
			<div className="mb-6">
				<h4 className="text-sm font-medium text-muted-foreground">
					Almost done
				</h4>
				<h2 className="text-2xl font-semibold mt-1">Create your account</h2>
				<p className="text-muted-foreground text-sm mt-1">
					Set up your account to receive your personalized ACME quote
				</p>
			</div>

			<form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
				{/* Social auth */}
				<div className="grid grid-cols-2 gap-2">
					{SOCIAL_PROVIDERS.map(({ label, Icon }) => (
						<Button
							key={label}
							type="button"
							variant="outline"
							className="gap-2"
						>
							<Icon />
							{label}
						</Button>
					))}
				</div>

				<div className="flex items-center gap-3">
					<div className="flex-1 h-px bg-border" />
					<span className="text-xs text-muted-foreground">
						or continue with email
					</span>
					<div className="flex-1 h-px bg-border" />
				</div>

				{/* Email */}
				<div className="flex flex-col gap-1.5">
					<Label htmlFor="email">Email</Label>
					<Input
						id="email"
						name="email"
						type="email"
						placeholder="you@example.com"
						value={fields.email}
						onChange={handleChange}
						onBlur={handleBlur}
						aria-invalid={!!errors.email}
						aria-describedby={errors.email ? "email-error" : undefined}
					/>
					{errors.email && (
						<p id="email-error" className="text-destructive text-sm">
							{errors.email}
						</p>
					)}
				</div>

				{/* Password */}
				<div className="flex flex-col gap-1.5">
					<Label htmlFor="password">Password</Label>
					<PasswordInput
						id="password"
						name="password"
						placeholder="Min. 8 characters"
						value={fields.password}
						onChange={handleChange}
						onBlur={handleBlur}
						aria-invalid={!!errors.password}
						aria-describedby={errors.password ? "password-error" : undefined}
						show={showPassword}
						onToggle={() => setShowPassword((v) => !v)}
					/>
					{fields.password && strength && (
						<PasswordStrengthMeter strength={strength} />
					)}
					{errors.password && (
						<p id="password-error" className="text-destructive text-sm">
							{errors.password}
						</p>
					)}
				</div>

				{/* Confirm password */}
				<div className="flex flex-col gap-1.5">
					<Label htmlFor="confirmPassword">Confirm password</Label>
					<PasswordInput
						id="confirmPassword"
						name="confirmPassword"
						placeholder="Re-enter your password"
						value={fields.confirmPassword}
						onChange={handleChange}
						onBlur={handleBlur}
						aria-invalid={!!errors.confirmPassword}
						aria-describedby={
							errors.confirmPassword ? "confirm-error" : undefined
						}
						show={showConfirm}
						onToggle={() => setShowConfirm((v) => !v)}
					/>
					{errors.confirmPassword && (
						<p id="confirm-error" className="text-destructive text-sm">
							{errors.confirmPassword}
						</p>
					)}
				</div>

				{/* Checkboxes */}
				<div className="flex flex-col gap-3">
					<div className="flex items-start gap-2">
						<Checkbox
							id="optInMarketing"
							checked={fields.optInMarketing}
							onCheckedChange={(checked) =>
								handleCheckboxChange("optInMarketing", checked === true)
							}
						/>
						<Label
							htmlFor="optInMarketing"
							className="text-sm font-normal leading-snug cursor-pointer"
						>
							Opt in to marketing communications
						</Label>
					</div>

					<div className="flex flex-col gap-1">
						<div className="flex items-start gap-2">
							<Checkbox
								id="agreePrivacy"
								checked={fields.agreePrivacy}
								onCheckedChange={(checked) =>
									handleAgreePrivacyChange(checked === true)
								}
								aria-invalid={!!errors.agreePrivacy}
								aria-describedby={
									errors.agreePrivacy ? "privacy-error" : undefined
								}
							/>
							<Label
								htmlFor="agreePrivacy"
								className="text-sm font-normal leading-snug cursor-pointer"
							>
								I agree to the{" "}
								<a
									href="#"
									className="underline underline-offset-2 hover:text-primary"
								>
									Privacy Policy
								</a>{" "}
								<span className="text-destructive">*</span>
							</Label>
						</div>
						{errors.agreePrivacy && (
							<p id="privacy-error" className="text-destructive text-sm ml-6">
								{errors.agreePrivacy}
							</p>
						)}
					</div>
				</div>

				{/* Actions */}
				<div className="flex gap-3 mt-1">
					<Button
						type="button"
						variant="outline"
						className="flex-1"
						onClick={onBack}
					>
						Back
					</Button>
					<Button type="submit" className="flex-1">
						Get My Quote
					</Button>
				</div>
			</form>
		</motion.div>
	);
}
