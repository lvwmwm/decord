// Module ID: 16837
// Function ID: 16838
// Name: AgeNoticeSettingsPredicate
// Dependencies: [5976, 5977, 2]
// Exports: useIsAgeNoticeSettingsEnabled

// Module 16837 (AgeNoticeSettingsPredicate)
import AgeNoticeConstants from "AgeNoticeConstants" /* 5976 */;
import AgeNoticeExperiment from "AgeNoticeExperiment" /* 5977 */;
import size from "module_2" /* 2 */;

let closure_2 = AgeNoticeConstants.AGE_NOTICE_SETTINGS_LOCATION;
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeSettingsPredicate.tsx");

export function useIsAgeNoticeSettingsEnabled() {
  const obj = AgeNoticeExperiment;
  return obj.useIsAgeNoticeEnabled(closure_2);
}
