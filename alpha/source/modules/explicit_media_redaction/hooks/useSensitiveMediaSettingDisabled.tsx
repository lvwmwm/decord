// Module ID: 16805
// Function ID: 16806
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [16793, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 16805 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 16793 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
