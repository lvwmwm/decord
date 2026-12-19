// Module ID: 17054
// Function ID: 17055
// Name: AgeNoticeSettingsPredicate
// Dependencies: [5973, 5974, 2]
// Exports: useIsAgeNoticeSettingsEnabled

// Module 17054 (AgeNoticeSettingsPredicate)
import AgeNoticeConstants from "AgeNoticeConstants" /* 5973 */;
import AgeNoticeExperiment from "AgeNoticeExperiment" /* 5974 */;
import size from "module_2" /* 2 */;

let closure_2 = AgeNoticeConstants.AGE_NOTICE_SETTINGS_LOCATION;
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeSettingsPredicate.tsx");

export function useIsAgeNoticeSettingsEnabled() {
  const obj = AgeNoticeExperiment;
  return obj.useIsAgeNoticeEnabled(closure_2);
}
