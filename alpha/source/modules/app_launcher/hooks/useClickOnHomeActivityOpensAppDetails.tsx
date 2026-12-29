// Module ID: 13624
// Function ID: 13625
// Name: useClickOnHomeActivityOpensAppDetails
// Dependencies: [5226, 2]
// Exports: useClickOnHomeActivityOpensAppDetails

// Module 13624 (useClickOnHomeActivityOpensAppDetails)
import UserSettings from "UserSettings" /* 5226 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_launcher/hooks/useClickOnHomeActivityOpensAppDetails.tsx");

export function useClickOnHomeActivityOpensAppDetails() {
  const DeveloperMode = UserSettings.DeveloperMode;
  return DeveloperMode.useSetting();
}
