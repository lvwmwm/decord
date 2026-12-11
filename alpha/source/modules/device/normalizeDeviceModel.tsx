// Module ID: 18790
// Function ID: 18791
// Name: normalizeDeviceModel
// Dependencies: [2]
// Exports: normalizeDeviceModel

// Module 18790 (normalizeDeviceModel)
import size from "module_2" /* 2 */;

const set = new Set(["system product name", "system manufacturer", "to be filled by oem", "default string", "not applicable", "none", "unknown", "oem"]);
const result = size.fileFinishedImporting("modules/device/normalizeDeviceModel.tsx");

export function normalizeDeviceModel(deviceModel) {
  let trimmed;
  if (deviceModel != null) {
    trimmed = deviceModel.trim();
  }
  if (null != trimmed) {
    if ("" !== trimmed) {
      let tmp3 = null;
      const str2 = trimmed.toLowerCase();
      const str3 = str2.replace(/\./g, "");
      if (!set.has(str3.replace(/\s+/g, " "))) {
        tmp3 = trimmed;
      }
      return tmp3;
    }
  }
  return null;
}
