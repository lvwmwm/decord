// Module ID: 13061
// Function ID: 13062
// Name: useClickOnHomeActivityOpensAppDetails
// Dependencies: [4869, 2]
// Exports: useClickOnHomeActivityOpensAppDetails

// Module 13061 (useClickOnHomeActivityOpensAppDetails)
import UserSettings from "UserSettings" /* 4869 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/app_launcher/hooks/useClickOnHomeActivityOpensAppDetails.tsx");

export function useClickOnHomeActivityOpensAppDetails() {
  const DeveloperMode = UserSettings.DeveloperMode;
  return DeveloperMode.useSetting();
}
