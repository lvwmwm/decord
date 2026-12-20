// Module ID: 17212
// Function ID: 17213
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [17200, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 17212 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 17200 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
