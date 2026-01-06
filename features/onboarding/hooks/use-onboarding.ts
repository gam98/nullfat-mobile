import { useOnboardingStore } from "@/store/onboarding-store";

export const useOnboarding = () => {
  return useOnboardingStore();
};