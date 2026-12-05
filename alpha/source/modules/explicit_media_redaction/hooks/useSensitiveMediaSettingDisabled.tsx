// Module ID: 16705
// Function ID: 16706
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [16693, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 16705 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 16693 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
