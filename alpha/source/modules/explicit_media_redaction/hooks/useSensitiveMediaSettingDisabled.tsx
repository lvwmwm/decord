// Module ID: 17355
// Function ID: 17356
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [17343, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 17355 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 17343 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
