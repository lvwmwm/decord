// Module ID: 17334
// Function ID: 17335
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [17322, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 17334 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 17322 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
