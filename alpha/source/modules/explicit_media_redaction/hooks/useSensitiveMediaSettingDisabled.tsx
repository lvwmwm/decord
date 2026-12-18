// Module ID: 17153
// Function ID: 17154
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [17141, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 17153 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 17141 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
