// Module ID: 16896
// Function ID: 16897
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [16884, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 16896 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 16884 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
