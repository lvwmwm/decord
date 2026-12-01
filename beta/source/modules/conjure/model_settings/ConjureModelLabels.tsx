// Module ID: 18571
// Function ID: 18572
// Name: ConjureModelLabels
// Dependencies: [4246, 1112, 2]
// Exports: modelTierMessage, tierTooltip

// Module 18571 (ConjureModelLabels)
import intl2 from "intl" /* 1112 */;
import _modDef4246 from "module_4246" /* 4246 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/model_settings/ConjureModelLabels.tsx");

export function modelTierMessage(value) {
  if ("simple" === value) {
    return _modDef4246["/tlOR5"];
  } else if ("balanced" === value) {
    return _modDef4246.wNhuGQ;
  } else if ("complex" === value) {
    return _modDef4246.FxoUwB;
  } else {
    return null;
  }
}
export function tierTooltip(title, arg1) {
  let intl;
  let obj;
  let prop;
  if ("simple" === arg1) {
    prop = _modDef4246["/tlOR5"];
  } else if ("balanced" === arg1) {
    prop = _modDef4246.wNhuGQ;
  } else {
    prop = null;
    if ("complex" === arg1) {
      prop = _modDef4246.FxoUwB;
    }
  }
  if (null != prop) {
    const obj2 = { title, body: intl.string(prop) };
    intl = intl2.intl;
    obj = obj2;
  } else {
    obj = { body: title };
  }
  return obj;
}
export const THINKING_LABELS = { low: "Low", medium: "Medium", high: "High", xhigh: "Extra high", max: "Max" };
