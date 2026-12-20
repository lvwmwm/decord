// Module ID: 16901
// Function ID: 16902
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [16889, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 16901 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 16889 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
