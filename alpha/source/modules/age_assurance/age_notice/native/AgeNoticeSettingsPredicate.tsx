// Module ID: 16616
// Function ID: 16617
// Name: AgeNoticeSettingsPredicate
// Dependencies: [5856, 5857, 2]
// Exports: useIsAgeNoticeSettingsEnabled

// Module 16616 (AgeNoticeSettingsPredicate)
import AgeNoticeConstants from "AgeNoticeConstants" /* 5856 */;
import AgeNoticeExperiment from "AgeNoticeExperiment" /* 5857 */;
import size from "module_2" /* 2 */;

let closure_2 = AgeNoticeConstants.AGE_NOTICE_SETTINGS_LOCATION;
const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeSettingsPredicate.tsx");

export function useIsAgeNoticeSettingsEnabled() {
  const obj = AgeNoticeExperiment;
  return obj.useIsAgeNoticeEnabled(closure_2);
}
