import { useState } from "react";
import "./App.css";
import logo from "@/assets/images/logo.svg";
import { useStep1Form } from "@/hooks/useStep1Form";
import { useStep2Form } from "@/hooks/useStep2Form";
import { Step1Form } from "@/components/Step1Form";
import { Step2Form } from "@/components/Step2Form";
import { SuccessCard } from "@/components/SuccessCard";
import { Separator } from "@/components/ui/separator";

function App() {
	const [step, setStep] = useState<1 | 2>(1);
	const step2 = useStep2Form();
	const step1 = useStep1Form(() => setStep(2));

	if (step2.submitted) return <SuccessCard />;

	return (
		<div className="w-full h-full p-0 m-0 flex">
			<div className="min-h-screen bg-background p-8 basis-1/2">
				<div
					id="inner"
					className="w-full max-w-md flex flex-col items-center justify-start gap-16 mx-auto"
				>
					<div className="flex flex-col items-start gap-8 h-auto w-full">
						<img src={logo} alt="ACME Insurance" width={100} />
						<h1 className="text-4xl">Signup to get a quote</h1>
					</div>

					<Separator />

					{step === 1 && <Step1Form {...step1} />}
					{step === 2 && <Step2Form {...step2} onBack={() => setStep(1)} />}
				</div>
			</div>

			<div className="basis-1/2 bg-[url('@/assets/images/hero.jpg')] bg-cover bg-center m-4 rounded-2xl" />
		</div>
	);
}

export default App;
