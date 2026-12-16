// Module ID: 13220
// Function ID: 13221
// Name: useClickOnHomeActivityOpensAppDetails
// Dependencies: [5138, 2]
// Exports: useClickOnHomeActivityOpensAppDetails

// Module 13220 (useClickOnHomeActivityOpensAppDetails)
import UserSettings from "UserSettings" /* 5138 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_launcher/hooks/useClickOnHomeActivityOpensAppDetails.tsx");

export function useClickOnHomeActivityOpensAppDetails() {
  const DeveloperMode = UserSettings.DeveloperMode;
  return DeveloperMode.useSetting();
}
