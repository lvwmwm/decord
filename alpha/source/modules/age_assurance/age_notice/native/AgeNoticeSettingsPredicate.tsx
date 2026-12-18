// Module ID: 16998
// Function ID: 16999
// Name: AgeNoticeSettingsPredicate
// Dependencies: [6001, 6002, 2]
// Exports: useIsAgeNoticeSettingsEnabled

// Module 16998 (AgeNoticeSettingsPredicate)
import AgeNoticeConstants from "AgeNoticeConstants" /* 6001 */;
import AgeNoticeExperiment from "AgeNoticeExperiment" /* 6002 */;
import size from "module_2" /* 2 */;

let closure_2 = AgeNoticeConstants.AGE_NOTICE_SETTINGS_LOCATION;
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeSettingsPredicate.tsx");

export function useIsAgeNoticeSettingsEnabled() {
  const obj = AgeNoticeExperiment;
  return obj.useIsAgeNoticeEnabled(closure_2);
}
