// Module ID: 12872
// Function ID: 12873
// Name: useClickOnHomeActivityOpensAppDetails
// Dependencies: [5043, 2]
// Exports: useClickOnHomeActivityOpensAppDetails

// Module 12872 (useClickOnHomeActivityOpensAppDetails)
import UserSettings from "UserSettings" /* 5043 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_launcher/hooks/useClickOnHomeActivityOpensAppDetails.tsx");

export function useClickOnHomeActivityOpensAppDetails() {
  const DeveloperMode = UserSettings.DeveloperMode;
  return DeveloperMode.useSetting();
}
