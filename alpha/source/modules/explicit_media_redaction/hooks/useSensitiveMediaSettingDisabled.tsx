// Module ID: 17403
// Function ID: 17404
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [17391, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 17403 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 17391 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
