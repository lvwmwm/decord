// Module ID: 16097
// Function ID: 16098
// Name: isLabsFeedbackBypassEnabled
// Dependencies: [5926, 9934, 504, 2]
// Exports: default, useIsLabsFeedbackBypassEnabled

// Module 16097 (isLabsFeedbackBypassEnabled)
import get_initialized from "get initialized" /* 504 */;
import DevSettingsStore from "DevSettingsStore" /* 5926 */;
import DeveloperExperimentStore from "DeveloperExperimentStore" /* 9934 */;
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
