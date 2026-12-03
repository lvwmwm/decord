// Module ID: 16563
// Function ID: 16564
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [16551, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 16563 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 16551 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
