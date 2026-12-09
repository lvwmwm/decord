// Module ID: 16753
// Function ID: 16754
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [16741, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 16753 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 16741 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
