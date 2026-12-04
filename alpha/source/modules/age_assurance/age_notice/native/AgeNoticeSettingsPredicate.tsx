// Module ID: 16480
// Function ID: 16481
// Name: AgeNoticeSettingsPredicate
// Dependencies: [5881, 5882, 2]
// Exports: useIsAgeNoticeSettingsEnabled

// Module 16480 (AgeNoticeSettingsPredicate)
import AgeNoticeConstants from "AgeNoticeConstants" /* 5881 */;
import AgeNoticeExperiment from "AgeNoticeExperiment" /* 5882 */;
import size from "module_2" /* 2 */;

let closure_2 = AgeNoticeConstants.AGE_NOTICE_SETTINGS_LOCATION;
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeSettingsPredicate.tsx");

export function useIsAgeNoticeSettingsEnabled() {
  const obj = AgeNoticeExperiment;
  return obj.useIsAgeNoticeEnabled(closure_2);
}
