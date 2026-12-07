// Module ID: 12974
// Function ID: 12975
// Name: useClickOnHomeActivityOpensAppDetails
// Dependencies: [5011, 2]
// Exports: useClickOnHomeActivityOpensAppDetails

// Module 12974 (useClickOnHomeActivityOpensAppDetails)
import UserSettings from "UserSettings" /* 5011 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_launcher/hooks/useClickOnHomeActivityOpensAppDetails.tsx");

export function useClickOnHomeActivityOpensAppDetails() {
  const DeveloperMode = UserSettings.DeveloperMode;
  return DeveloperMode.useSetting();
}
