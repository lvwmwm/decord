// Module ID: 16767
// Function ID: 16768
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [16755, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 16767 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 16755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
