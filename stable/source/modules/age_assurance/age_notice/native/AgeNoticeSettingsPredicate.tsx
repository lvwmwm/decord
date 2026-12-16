// Module ID: 16604
// Function ID: 16605
// Name: AgeNoticeSettingsPredicate
// Dependencies: [5855, 5856, 2]
// Exports: useIsAgeNoticeSettingsEnabled

// Module 16604 (AgeNoticeSettingsPredicate)
import AgeNoticeConstants from "AgeNoticeConstants" /* 5855 */;
import AgeNoticeExperiment from "AgeNoticeExperiment" /* 5856 */;
import size from "module_2" /* 2 */;

let closure_2 = AgeNoticeConstants.AGE_NOTICE_SETTINGS_LOCATION;
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeSettingsPredicate.tsx");

export function useIsAgeNoticeSettingsEnabled() {
  const obj = AgeNoticeExperiment;
  return obj.useIsAgeNoticeEnabled(closure_2);
}
