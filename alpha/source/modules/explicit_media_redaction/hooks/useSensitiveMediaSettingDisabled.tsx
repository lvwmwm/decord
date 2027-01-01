// Module ID: 17499
// Function ID: 17500
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [17487, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 17499 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 17487 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
