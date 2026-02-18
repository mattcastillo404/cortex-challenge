import type { PasswordStrength } from "@/types/registration";
import { strengthConfig } from "@/utils/validation";

type PasswordStrengthMeterProps = {
	strength: PasswordStrength;
};

export function PasswordStrengthMeter({ strength }: PasswordStrengthMeterProps) {
	const config = strengthConfig[strength];
	return (
		<div className="flex flex-col gap-1 mt-1">
			<div className="flex gap-1">
				{Array.from({ length: 4 }).map((_, i) => (
					<div
						key={i}
						className={`h-1.5 flex-1 rounded-full transition-colors ${
							i < config.segments ? config.color : "bg-muted-foreground/20"
						}`}
					/>
				))}
			</div>
			<p className="text-xs text-muted-foreground">
				Strength: <span className="font-medium">{config.label}</span>
			</p>
		</div>
	);
}
