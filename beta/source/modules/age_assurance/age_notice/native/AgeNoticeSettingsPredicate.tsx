// Module ID: 16252
// Function ID: 16253
// Name: AgeNoticeSettingsPredicate
// Dependencies: [6894, 6895, 2]
// Exports: useIsAgeNoticeSettingsEnabled

// Module 16252 (AgeNoticeSettingsPredicate)
import AgeNoticeConstants from "AgeNoticeConstants" /* 6894 */;
import AgeNoticeExperiment from "AgeNoticeExperiment" /* 6895 */;
import size from "module_2" /* 2 */;

let closure_2 = AgeNoticeConstants.AGE_NOTICE_SETTINGS_LOCATION;
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeSettingsPredicate.tsx");

export function useIsAgeNoticeSettingsEnabled() {
  const obj = AgeNoticeExperiment;
  return obj.useIsAgeNoticeEnabled(closure_2);
}
