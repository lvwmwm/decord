// Module ID: 11154
// Function ID: 11155
// Name: ConjureModelLabels
// Dependencies: [4434, 1114, 2]
// Exports: modelTierMessage, tierTooltip

// Module 11154 (ConjureModelLabels)
import intl2 from "intl" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/model_settings/ConjureModelLabels.tsx");

export function modelTierMessage(value) {
  if ("simple" === value) {
    return _modDef4434["/tlOR5"];
  } else if ("balanced" === value) {
    return _modDef4434.wNhuGQ;
  } else if ("complex" === value) {
    return _modDef4434.FxoUwB;
  } else {
    return null;
  }
}
export function tierTooltip(title, arg1) {
  let intl;
  let obj;
  let prop;
  if ("simple" === arg1) {
    prop = _modDef4434["/tlOR5"];
  } else if ("balanced" === arg1) {
    prop = _modDef4434.wNhuGQ;
  } else {
    prop = null;
    if ("complex" === arg1) {
      prop = _modDef4434.FxoUwB;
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
