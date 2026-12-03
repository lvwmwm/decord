// Module ID: 5523
// Function ID: 5524
// Name: sanitizeAudioDeviceHardwareId
// Dependencies: [2]
// Exports: default

// Module 5523 (sanitizeAudioDeviceHardwareId)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/media_engine/sanitizeAudioDeviceHardwareId.tsx");

export default function sanitizeAudioDeviceHardwareId(str) {
  let trimmed;
  if (str != null) {
    trimmed = str.trim();
  }
  if (null != trimmed) {
    if (trimmed.includes("\\")) {
      const parts = trimmed.split("\\", 2);
      let replaced = null;
      if (!parts.every((item) => "" === item.trim())) {
        str = parts.join("\\");
        const str2 = str.trim();
        const str4 = str2.replace(/Dev_[0-9a-f]{12,}/gi, "Dev_<redacted>");
        replaced = str4.replace(/(^|[_&\\])[0-9a-f]{12,}(?=$|[_&\\])/gi, "$1<redacted>");
      }
      return replaced;
    }
  }
  return null;
};
