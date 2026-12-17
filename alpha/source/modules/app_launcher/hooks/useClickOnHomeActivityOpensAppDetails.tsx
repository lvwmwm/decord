// Module ID: 13286
// Function ID: 13287
// Name: useClickOnHomeActivityOpensAppDetails
// Dependencies: [5143, 2]
// Exports: useClickOnHomeActivityOpensAppDetails

// Module 13286 (useClickOnHomeActivityOpensAppDetails)
import UserSettings from "UserSettings" /* 5143 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_launcher/hooks/useClickOnHomeActivityOpensAppDetails.tsx");

export function useClickOnHomeActivityOpensAppDetails() {
  const DeveloperMode = UserSettings.DeveloperMode;
  return DeveloperMode.useSetting();
}
