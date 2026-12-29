// Module ID: 17248
// Function ID: 17249
// Name: AgeNoticeSettingsPredicate
// Dependencies: [6072, 6073, 2]
// Exports: useIsAgeNoticeSettingsEnabled

// Module 17248 (AgeNoticeSettingsPredicate)
import AgeNoticeConstants from "AgeNoticeConstants" /* 6072 */;
import AgeNoticeExperiment from "AgeNoticeExperiment" /* 6073 */;
import size from "module_2" /* 2 */;

let closure_2 = AgeNoticeConstants.AGE_NOTICE_SETTINGS_LOCATION;
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeSettingsPredicate.tsx");

export function useIsAgeNoticeSettingsEnabled() {
  const obj = AgeNoticeExperiment;
  return obj.useIsAgeNoticeEnabled(closure_2);
}
