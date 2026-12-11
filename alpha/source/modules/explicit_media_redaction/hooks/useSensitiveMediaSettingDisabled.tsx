// Module ID: 16848
// Function ID: 16849
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [16836, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 16848 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 16836 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
