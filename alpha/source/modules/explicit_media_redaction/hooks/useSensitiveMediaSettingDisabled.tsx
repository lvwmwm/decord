// Module ID: 16867
// Function ID: 16868
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [16855, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 16867 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 16855 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
