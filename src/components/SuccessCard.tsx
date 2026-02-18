import {
	Card,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";

export function SuccessCard() {
	return (
		<div className="w-full h-full p-0 m-0 flex">
			<div className="min-h-screen w-full flex flex-col items-center justify-center gap-6 bg-muted p-8">
				<Card className="w-full max-w-md text-left">
					<CardHeader>
						<CardTitle className="text-2xl">You're all set!</CardTitle>
						<CardDescription>
							Your quote request has been submitted. We'll be in touch shortly.
						</CardDescription>
					</CardHeader>
				</Card>
			</div>
		</div>
	);
}
