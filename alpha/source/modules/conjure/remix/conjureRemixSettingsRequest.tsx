// Module ID: 19448
// Function ID: 19449
// Name: conjureRemixSettingsRequest
// Dependencies: [1114, 4454, 2]
// Exports: conjureRemixSettingsRequest

// Module 19448 (conjureRemixSettingsRequest)
import intl2 from "intl" /* 1114 */;
import _modDef4454 from "module_4454" /* 4454 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/remix/conjureRemixSettingsRequest.tsx");

export function conjureRemixSettingsRequest(projectEvent) {
  let intl;
  let type;
  if (projectEvent != null) {
    type = projectEvent.type;
  }
  let settings_keys;
  if ("remixed" === type) {
    settings_keys = projectEvent.settings_keys;
  }
  let tmp3 = null;
  if (null != settings_keys) {
    tmp3 = null;
    if (0 !== settings_keys.length) {
      const obj = { keys: settings_keys, note: intl.string(_modDef4454.F2yVHg) };
      intl = intl2.intl;
      tmp3 = obj;
    }
  }
  return tmp3;
}
