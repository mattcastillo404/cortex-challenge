import { motion } from "motion/react";
import { CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupButton,
	InputGroupInput,
} from "@/components/ui/input-group";
import type { useStep1Form } from "@/hooks/useStep1Form";

type Step1FormProps = ReturnType<typeof useStep1Form>;

export function Step1Form({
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
}: Step1FormProps) {
	return (
		<motion.div
			className="w-full text-left my-auto h-full"
			initial={{ opacity: 0, x: 40 }}
			animate={{ opacity: 1, x: 0 }}
			transition={{ duration: 0.35, ease: "easeOut" }}
		>
			<div className="mb-6 flex flex-col gap-1">
				<h4 className="text-sm font-medium text-muted-foreground">
					Get started
				</h4>
				<h2 className="text-2xl font-semibold mt-1">Check your eligibility</h2>
				<p className="text-muted-foreground text-sm mt-1">
					Enter your info to see if you qualify for a quote
				</p>
			</div>

			<form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
				{/* Birthdate */}
				<div className="flex flex-col gap-1.5">
					<Label htmlFor="birthdate">Date of birth</Label>
					<Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
						<InputGroup aria-invalid={!!errors.birthdate}>
							<InputGroupInput
								id="birthdate"
								name="birthdate"
								type="text"
								inputMode="numeric"
								placeholder="MM/DD/YYYY"
								value={birthdateInput}
								onChange={handleBirthdateInputChange}
								onBlur={handleBirthdateBlur}
								aria-invalid={!!errors.birthdate}
								aria-describedby={
									errors.birthdate ? "birthdate-error" : undefined
								}
							/>
							<InputGroupAddon align="inline-end">
								<PopoverTrigger asChild>
									<InputGroupButton
										aria-label="Open date picker"
										size="icon-sm"
									>
										<CalendarIcon />
									</InputGroupButton>
								</PopoverTrigger>
							</InputGroupAddon>
						</InputGroup>
						<PopoverContent className="w-auto p-0" align="end">
							<Calendar
								mode="single"
								captionLayout="dropdown"
								selected={
									fields.birthdate
										? new Date(fields.birthdate + "T00:00:00")
										: undefined
								}
								onSelect={handleCalendarSelect}
								disabled={(date) => date > new Date()}
								fromYear={1900}
								toYear={new Date().getFullYear()}
							/>
						</PopoverContent>
					</Popover>
					{errors.birthdate && (
						<p id="birthdate-error" className="text-destructive text-sm">
							{errors.birthdate}
						</p>
					)}
				</div>

				{/* ZIP code */}
				<div className="flex flex-col gap-1.5">
					<Label htmlFor="zip">ZIP code</Label>
					<Input
						id="zip"
						name="zip"
						type="text"
						inputMode="numeric"
						maxLength={5}
						placeholder="e.g. 90210"
						value={fields.zip}
						onChange={handleChange}
						onBlur={handleBlur}
						aria-invalid={!!errors.zip}
						aria-describedby={errors.zip ? "zip-error" : undefined}
					/>
					{errors.zip && (
						<p id="zip-error" className="text-destructive text-sm">
							{errors.zip}
						</p>
					)}
				</div>

				<Button type="submit" variant="cta" className="w-full mt-1">
					Continue
				</Button>
			</form>
		</motion.div>
	);
}
