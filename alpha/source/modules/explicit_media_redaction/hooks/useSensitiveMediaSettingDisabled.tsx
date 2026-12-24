// Module ID: 17346
// Function ID: 17347
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [17334, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 17346 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 17334 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
