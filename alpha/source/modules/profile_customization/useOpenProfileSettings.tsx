// Module ID: 10637
// Function ID: 10638
// Name: useOpenProfileSettings
// Dependencies: [19, 10638, 10639, 2]
// Exports: default

// Module 10637 (useOpenProfileSettings)
import react from "react" /* 19 */;
import openProfileSettings from "openProfileSettings" /* 10639 */;
import size from "module_2" /* 2 */;

react.useCallback;
const result = size.fileFinishedImporting("modules/profile_customization/useOpenProfileSettings.tsx");

export default function useOpenProfileSettings() {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  const guild = obj.guild;
  const scrollPosition = obj.scrollPosition;
  const initialTab = obj.initialTab;
  const analyticsLocations = obj.analyticsLocations;
  let obj2 = guild(scrollPosition[1]);
  const isEligibleForUserProfileWYSIWYGEditing = obj2.useIsEligibleForUserProfileWYSIWYGEditing("useOpenProfileSettings");
  const items = [guild, scrollPosition, initialTab, analyticsLocations, isEligibleForUserProfileWYSIWYGEditing];
  return initialTab(() => {
    const obj = openProfileSettings;
    const obj2 = { guild, scrollPosition, initialTab, analyticsLocations, isWYSIWYGEnabled: isEligibleForUserProfileWYSIWYGEditing };
    return obj.openProfileSettings(obj2);
  }, items);
};
