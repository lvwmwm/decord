// Module ID: 16747
// Function ID: 16748
// Name: AgeNoticeSettingsPredicate
// Dependencies: [5907, 5908, 2]
// Exports: useIsAgeNoticeSettingsEnabled

// Module 16747 (AgeNoticeSettingsPredicate)
import AgeNoticeConstants from "AgeNoticeConstants" /* 5907 */;
import AgeNoticeExperiment from "AgeNoticeExperiment" /* 5908 */;
import size from "module_2" /* 2 */;

let closure_2 = AgeNoticeConstants.AGE_NOTICE_SETTINGS_LOCATION;
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeSettingsPredicate.tsx");

export function useIsAgeNoticeSettingsEnabled() {
  const obj = AgeNoticeExperiment;
  return obj.useIsAgeNoticeEnabled(closure_2);
}
