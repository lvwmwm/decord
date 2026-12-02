// Module ID: 16401
// Function ID: 16402
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [16389, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 16401 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 16389 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
