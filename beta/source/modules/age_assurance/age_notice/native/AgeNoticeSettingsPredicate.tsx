// Module ID: 16195
// Function ID: 16196
// Name: AgeNoticeSettingsPredicate
// Dependencies: [6837, 6838, 2]
// Exports: useIsAgeNoticeSettingsEnabled

// Module 16195 (AgeNoticeSettingsPredicate)
import AgeNoticeConstants from "AgeNoticeConstants" /* 6837 */;
import AgeNoticeExperiment from "AgeNoticeExperiment" /* 6838 */;
import size from "module_2" /* 2 */;

let closure_2 = AgeNoticeConstants.AGE_NOTICE_SETTINGS_LOCATION;
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeSettingsPredicate.tsx");

export function useIsAgeNoticeSettingsEnabled() {
  const obj = AgeNoticeExperiment;
  return obj.useIsAgeNoticeEnabled(closure_2);
}
