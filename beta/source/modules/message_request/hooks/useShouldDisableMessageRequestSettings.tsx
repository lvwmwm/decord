// Module ID: 18597
// Function ID: 18598
// Name: useShouldDisableMessageRequestSettings
// Dependencies: [6050, 6063, 8508, 2]
// Exports: useShouldDisableMessageRequestSettings

// Module 18597 (useShouldDisableMessageRequestSettings)
import AgeVerificationUtils from "AgeVerificationUtils" /* 6050 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 6063 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8508 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useShouldDisableMessageRequestSettings.tsx");

export function useShouldDisableMessageRequestSettings() {
  const obj = AgeVerificationUtils;
  let isVerifiedTeen = obj.useIsVerifiedTeen();
  const useIsSettingTeenByDefault = RegionalFeatureConfigUtils.useIsSettingTeenByDefault;
  RegionalFeatureConfigUtils;
  if (isVerifiedTeen) {
    isVerifiedTeen = useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  }
  return isVerifiedTeen;
}
