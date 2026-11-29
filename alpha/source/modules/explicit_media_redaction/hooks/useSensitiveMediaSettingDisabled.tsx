// Module ID: 16343
// Function ID: 16344
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [16331, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 16343 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 16331 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
