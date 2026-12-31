// Module ID: 13737
// Function ID: 13738
// Name: useClickOnHomeActivityOpensAppDetails
// Dependencies: [5226, 2]
// Exports: useClickOnHomeActivityOpensAppDetails

// Module 13737 (useClickOnHomeActivityOpensAppDetails)
import UserSettings from "UserSettings" /* 5226 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_launcher/hooks/useClickOnHomeActivityOpensAppDetails.tsx");

export function useClickOnHomeActivityOpensAppDetails() {
  const DeveloperMode = UserSettings.DeveloperMode;
  return DeveloperMode.useSetting();
}
