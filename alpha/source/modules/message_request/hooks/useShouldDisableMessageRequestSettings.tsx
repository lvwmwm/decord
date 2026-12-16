// Module ID: 18260
// Function ID: 18261
// Name: useShouldDisableMessageRequestSettings
// Dependencies: [5957, 5970, 8413, 2]
// Exports: useShouldDisableMessageRequestSettings

// Module 18260 (useShouldDisableMessageRequestSettings)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5957 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5970 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8413 */;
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
