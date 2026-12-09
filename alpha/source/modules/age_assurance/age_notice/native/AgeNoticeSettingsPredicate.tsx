// Module ID: 16651
// Function ID: 16652
// Name: AgeNoticeSettingsPredicate
// Dependencies: [5870, 5871, 2]
// Exports: useIsAgeNoticeSettingsEnabled

// Module 16651 (AgeNoticeSettingsPredicate)
import AgeNoticeConstants from "AgeNoticeConstants" /* 5870 */;
import AgeNoticeExperiment from "AgeNoticeExperiment" /* 5871 */;
import size from "module_2" /* 2 */;

let closure_2 = AgeNoticeConstants.AGE_NOTICE_SETTINGS_LOCATION;
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeSettingsPredicate.tsx");

export function useIsAgeNoticeSettingsEnabled() {
  const obj = AgeNoticeExperiment;
  return obj.useIsAgeNoticeEnabled(closure_2);
}
