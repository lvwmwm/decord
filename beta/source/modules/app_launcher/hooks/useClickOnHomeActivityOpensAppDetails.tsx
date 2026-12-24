// Module ID: 13543
// Function ID: 13544
// Name: useClickOnHomeActivityOpensAppDetails
// Dependencies: [5224, 2]
// Exports: useClickOnHomeActivityOpensAppDetails

// Module 13543 (useClickOnHomeActivityOpensAppDetails)
import UserSettings from "UserSettings" /* 5224 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_launcher/hooks/useClickOnHomeActivityOpensAppDetails.tsx");

export function useClickOnHomeActivityOpensAppDetails() {
  const DeveloperMode = UserSettings.DeveloperMode;
  return DeveloperMode.useSetting();
}
