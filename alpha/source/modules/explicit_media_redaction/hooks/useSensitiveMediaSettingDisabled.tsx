// Module ID: 17485
// Function ID: 17486
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [17473, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 17485 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 17473 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
