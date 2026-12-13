// Module ID: 16897
// Function ID: 16898
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [16885, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 16897 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 16885 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
