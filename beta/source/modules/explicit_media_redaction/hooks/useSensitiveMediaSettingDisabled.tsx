// Module ID: 16755
// Function ID: 16756
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [16743, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 16755 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 16743 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
