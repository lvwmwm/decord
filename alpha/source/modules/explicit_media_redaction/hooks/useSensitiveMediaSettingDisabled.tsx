// Module ID: 16994
// Function ID: 16995
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [16982, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 16994 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 16982 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
