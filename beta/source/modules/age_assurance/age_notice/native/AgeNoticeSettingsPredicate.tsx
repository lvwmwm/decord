// Module ID: 16602
// Function ID: 16603
// Name: AgeNoticeSettingsPredicate
// Dependencies: [5853, 5854, 2]
// Exports: useIsAgeNoticeSettingsEnabled

// Module 16602 (AgeNoticeSettingsPredicate)
import AgeNoticeConstants from "AgeNoticeConstants" /* 5853 */;
import AgeNoticeExperiment from "AgeNoticeExperiment" /* 5854 */;
import size from "module_2" /* 2 */;

let closure_2 = AgeNoticeConstants.AGE_NOTICE_SETTINGS_LOCATION;
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeSettingsPredicate.tsx");

export function useIsAgeNoticeSettingsEnabled() {
  const obj = AgeNoticeExperiment;
  return obj.useIsAgeNoticeEnabled(closure_2);
}
