// Module ID: 17030
// Function ID: 17031
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [17018, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 17030 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 17018 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
