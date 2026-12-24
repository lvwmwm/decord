// Module ID: 16109
// Function ID: 16110
// Name: isLabsFeedbackBypassEnabled
// Dependencies: [5928, 9939, 504, 2]
// Exports: default, useIsLabsFeedbackBypassEnabled

// Module 16109 (isLabsFeedbackBypassEnabled)
import get_initialized from "get initialized" /* 504 */;
import DevSettingsStore from "DevSettingsStore" /* 5928 */;
import DeveloperExperimentStore from "DeveloperExperimentStore" /* 9939 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/discord_labs/feedback/isLabsFeedbackBypassEnabled.tsx");

export default function isLabsFeedbackBypassEnabled() {
  const isDeveloper = DevSettingsStore.get("labs_feedback_bypass_timing_and_limits") && DeveloperExperimentStore.isDeveloper;
  return isDeveloper;
};
export function useIsLabsFeedbackBypassEnabled() {
  const items = [DevSettingsStore, DeveloperExperimentStore];
  const obj = get_initialized;
  return obj.useStateFromStores(items, () => {
    isDeveloper = DevSettingsStore.get("labs_feedback_bypass_timing_and_limits") && isDeveloper.isDeveloper;
    return isDeveloper;
  });
}
