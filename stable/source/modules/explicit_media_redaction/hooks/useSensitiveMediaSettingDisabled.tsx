// Module ID: 16900
// Function ID: 16901
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [16888, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 16900 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 16888 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
