// Module ID: 17191
// Function ID: 17192
// Name: AgeNoticeSettingsPredicate
// Dependencies: [6071, 6072, 2]
// Exports: useIsAgeNoticeSettingsEnabled

// Module 17191 (AgeNoticeSettingsPredicate)
import AgeNoticeConstants from "AgeNoticeConstants" /* 6071 */;
import AgeNoticeExperiment from "AgeNoticeExperiment" /* 6072 */;
import size from "module_2" /* 2 */;

let closure_2 = AgeNoticeConstants.AGE_NOTICE_SETTINGS_LOCATION;
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeSettingsPredicate.tsx");

export function useIsAgeNoticeSettingsEnabled() {
  const obj = AgeNoticeExperiment;
  return obj.useIsAgeNoticeEnabled(closure_2);
}
