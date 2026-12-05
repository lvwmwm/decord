// Module ID: 16632
// Function ID: 16633
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [16620, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 16632 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 16620 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
