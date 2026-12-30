// Module ID: 17464
// Function ID: 17465
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [17452, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 17464 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 17452 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
