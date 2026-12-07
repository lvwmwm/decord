// Module ID: 16754
// Function ID: 16755
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [16742, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 16754 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 16742 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
