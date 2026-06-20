import { useState, useCallback } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";
import { useI18n } from "@/lib/i18n";
import { WizardShell } from "@/components/wizard/WizardShell";
import { StepLanguage } from "@/components/wizard/StepLanguage";
import { StepPersonal } from "@/components/wizard/StepPersonal";
import { StepEmployment } from "@/components/wizard/StepEmployment";
import { StepPension } from "@/components/wizard/StepPension";
import { StepGoals } from "@/components/wizard/StepGoals";
import { StepRecommendation } from "@/components/wizard/StepRecommendation";
import { StepPayment } from "@/components/wizard/StepPayment";
import { StepContract } from "@/components/wizard/StepContract";
import { StepConfirmation } from "@/components/wizard/StepConfirmation";

export function SalesJourneyPage() {
  const { lang } = useI18n();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [appId, setAppId] = useState<Id<"applications"> | null>(null);
  const [refNumber, setRefNumber] = useState("");

  const createApp = useMutation(api.applications.create);
  const updateApp = useMutation(api.applications.update);
  const submitApp = useMutation(api.applications.submitApplication);

  const goNext = useCallback(async () => {
    // On leaving language step, create application
    if (step === 0 && !appId) {
      const result = await createApp({ language: lang });
      setAppId(result.id as Id<"applications">);
      setRefNumber(result.referenceNumber);
    }

    // Save data to backend periodically
    if (appId && step > 0) {
      try {
        await updateApp({ id: appId, data: formData });
      } catch (e) {
        console.error("Failed to save", e);
      }
    }

    // On contract sign, submit
    if (step === 7) {
      if (appId) {
        await updateApp({ id: appId, data: formData });
        await submitApp({ id: appId });
      }
    }

    setStep((s) => s + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [step, appId, formData, lang, createApp, updateApp, submitApp]);

  const goBack = useCallback(() => {
    setStep((s) => Math.max(1, s - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleUpdate = useCallback((data: Record<string, any>) => {
    setFormData(data);
  }, []);

  const handleRestart = useCallback(() => {
    setStep(0);
    setFormData({});
    setAppId(null);
    setRefNumber("");
  }, []);

  return (
    <WizardShell currentStep={step}>
      {step === 0 && <StepLanguage onNext={goNext} />}
      {step === 1 && <StepPersonal data={formData} onUpdate={handleUpdate} onNext={goNext} onBack={goBack} />}
      {step === 2 && <StepEmployment data={formData} onUpdate={handleUpdate} onNext={goNext} onBack={goBack} />}
      {step === 3 && <StepPension data={formData} onUpdate={handleUpdate} onNext={goNext} onBack={goBack} />}
      {step === 4 && <StepGoals data={formData} onUpdate={handleUpdate} onNext={goNext} onBack={goBack} />}
      {step === 5 && <StepRecommendation data={formData} onUpdate={handleUpdate} onNext={goNext} onBack={goBack} />}
      {step === 6 && <StepPayment data={formData} onUpdate={handleUpdate} onNext={goNext} onBack={goBack} />}
      {step === 7 && <StepContract data={formData} onUpdate={handleUpdate} onNext={goNext} onBack={goBack} />}
      {step === 8 && <StepConfirmation data={formData} referenceNumber={refNumber} onRestart={handleRestart} />}
    </WizardShell>
  );
}
