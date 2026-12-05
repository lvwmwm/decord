// Module ID: 16554
// Function ID: 16555
// Name: AgeNoticeSettingsPredicate
// Dependencies: [5852, 5853, 2]
// Exports: useIsAgeNoticeSettingsEnabled

// Module 16554 (AgeNoticeSettingsPredicate)
import AgeNoticeConstants from "AgeNoticeConstants" /* 5852 */;
import AgeNoticeExperiment from "AgeNoticeExperiment" /* 5853 */;
import size from "module_2" /* 2 */;

let closure_2 = AgeNoticeConstants.AGE_NOTICE_SETTINGS_LOCATION;
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeSettingsPredicate.tsx");

export function useIsAgeNoticeSettingsEnabled() {
  const obj = AgeNoticeExperiment;
  return obj.useIsAgeNoticeEnabled(closure_2);
}
