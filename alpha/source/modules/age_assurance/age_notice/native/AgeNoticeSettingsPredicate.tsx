// Module ID: 16876
// Function ID: 16877
// Name: AgeNoticeSettingsPredicate
// Dependencies: [5992, 5993, 2]
// Exports: useIsAgeNoticeSettingsEnabled

// Module 16876 (AgeNoticeSettingsPredicate)
import AgeNoticeConstants from "AgeNoticeConstants" /* 5992 */;
import AgeNoticeExperiment from "AgeNoticeExperiment" /* 5993 */;
import size from "module_2" /* 2 */;

let closure_2 = AgeNoticeConstants.AGE_NOTICE_SETTINGS_LOCATION;
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeSettingsPredicate.tsx");

export function useIsAgeNoticeSettingsEnabled() {
  const obj = AgeNoticeExperiment;
  return obj.useIsAgeNoticeEnabled(closure_2);
}
