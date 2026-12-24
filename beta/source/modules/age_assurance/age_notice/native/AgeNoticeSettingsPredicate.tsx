// Module ID: 17177
// Function ID: 17178
// Name: AgeNoticeSettingsPredicate
// Dependencies: [6069, 6070, 2]
// Exports: useIsAgeNoticeSettingsEnabled

// Module 17177 (AgeNoticeSettingsPredicate)
import AgeNoticeConstants from "AgeNoticeConstants" /* 6069 */;
import AgeNoticeExperiment from "AgeNoticeExperiment" /* 6070 */;
import size from "module_2" /* 2 */;

let closure_2 = AgeNoticeConstants.AGE_NOTICE_SETTINGS_LOCATION;
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeSettingsPredicate.tsx");

export function useIsAgeNoticeSettingsEnabled() {
  const obj = AgeNoticeExperiment;
  return obj.useIsAgeNoticeEnabled(closure_2);
}
