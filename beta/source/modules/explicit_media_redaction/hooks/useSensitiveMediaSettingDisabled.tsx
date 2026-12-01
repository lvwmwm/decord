// Module ID: 16344
// Function ID: 16345
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [16332, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 16344 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 16332 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
