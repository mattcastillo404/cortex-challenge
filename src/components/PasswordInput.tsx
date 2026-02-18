import { Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/input";

type PasswordInputProps = Omit<
	React.ComponentProps<typeof Input>,
	"type"
> & {
	show: boolean;
	onToggle: () => void;
};

export function PasswordInput({ show, onToggle, ...inputProps }: PasswordInputProps) {
	return (
		<div className="relative">
			<Input type={show ? "text" : "password"} className="pr-10" {...inputProps} />
			<button
				type="button"
				onClick={onToggle}
				className="absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground hover:text-foreground"
				aria-label={show ? "Hide password" : "Show password"}
			>
				{show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
			</button>
		</div>
	);
}
