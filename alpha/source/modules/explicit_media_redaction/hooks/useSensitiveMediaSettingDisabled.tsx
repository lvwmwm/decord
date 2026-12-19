// Module ID: 17209
// Function ID: 17210
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [17197, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 17209 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 17197 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
