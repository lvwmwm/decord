// Module ID: 20001
// Function ID: 20002
// Name: EmptyServerSettingsAuditLog
// Dependencies: [19, 21, 8568, 20002, 20003, 20004, 5051, 5731, 2]
// Exports: EmptyServerSettingsAuditLog, getEmptyServerSettingsAuditLogSource, useEmptyServerSettingsAuditLogSource

// Module 20001 (EmptyServerSettingsAuditLog)
import Fragment from "Fragment" /* 21 */;
import shared from "shared" /* 5051 */;
import FastImageDefault from "FastImage" /* 5731 */;
import _mod8568 from "module_8568" /* 8568 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

function dark() {
  return require("AssetRegistry");
}
function darker() {
  return require("AssetRegistry");
}
function light() {
  return require("AssetRegistry");
}
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("design/components/Illustration/native/redesign/generated/EmptyServerSettingsAuditLog.tsx");

export function getEmptyServerSettingsAuditLogSource(theme) {
  const obj = _mod8568;
  const obj2 = { dark, darker, light };
  return obj.getIllustrationSource(theme, obj2);
}
export function useEmptyServerSettingsAuditLogSource() {
  const obj = shared;
  const theme = obj.useThemeContext().theme;
  const obj2 = _mod8568;
  const obj3 = { dark, darker, light };
  return obj2.getIllustrationSource(theme, obj3);
}
export function EmptyServerSettingsAuditLog(arg0) {
  const obj = shared;
  const theme = obj.useThemeContext().theme;
  const obj2 = _mod8568;
  const obj3 = { dark, darker, light };
  const illustrationSource = obj2.getIllustrationSource(theme, obj3);
  FastImageDefault;
  const merged = Object.assign(arg0);
  return <tmp2 source={illustrationSource} />;
}
