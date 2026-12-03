// Module ID: 16413
// Function ID: 16414
// Name: AgeNoticeSettingsPredicate
// Dependencies: [5817, 5818, 2]
// Exports: useIsAgeNoticeSettingsEnabled

// Module 16413 (AgeNoticeSettingsPredicate)
import AgeNoticeConstants from "AgeNoticeConstants" /* 5817 */;
import AgeNoticeExperiment from "AgeNoticeExperiment" /* 5818 */;
import size from "module_2" /* 2 */;

let closure_2 = AgeNoticeConstants.AGE_NOTICE_SETTINGS_LOCATION;
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeSettingsPredicate.tsx");

export function useIsAgeNoticeSettingsEnabled() {
  const obj = AgeNoticeExperiment;
  return obj.useIsAgeNoticeEnabled(closure_2);
}
