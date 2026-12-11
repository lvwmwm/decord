// Module ID: 13069
// Function ID: 13070
// Name: useClickOnHomeActivityOpensAppDetails
// Dependencies: [5066, 2]
// Exports: useClickOnHomeActivityOpensAppDetails

// Module 13069 (useClickOnHomeActivityOpensAppDetails)
import UserSettings from "UserSettings" /* 5066 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_launcher/hooks/useClickOnHomeActivityOpensAppDetails.tsx");

export function useClickOnHomeActivityOpensAppDetails() {
  const DeveloperMode = UserSettings.DeveloperMode;
  return DeveloperMode.useSetting();
}
