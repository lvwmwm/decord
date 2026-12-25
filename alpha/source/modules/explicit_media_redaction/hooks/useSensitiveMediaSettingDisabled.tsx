// Module ID: 17347
// Function ID: 17348
// Name: useSensitiveMediaSettingDisabled
// Dependencies: [17335, 2]
// Exports: useSensitiveMediaSettingDisabled

// Module 17347 (useSensitiveMediaSettingDisabled)
import useParentalControlSettings from "useParentalControlSettings" /* 17335 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSensitiveMediaSettingDisabled.tsx");

export function useSensitiveMediaSettingDisabled() {
  const obj = useParentalControlSettings;
  return obj.useIsParentallyControlled();
}
