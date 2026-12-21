// Module ID: 17217
// Function ID: 17218
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [17205, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 17217 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 17205 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
