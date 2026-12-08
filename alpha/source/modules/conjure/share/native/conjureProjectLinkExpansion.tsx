// Module ID: 11824
// Function ID: 11825
// Name: conjureProjectLinkExpansion
// Dependencies: [109, 560, 2]
// Exports: isConjureProjectLinkDescriptionExpanded, toggleConjureProjectLinkDescription

// Module 11824 (conjureProjectLinkExpansion)
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import module_560 from "module_560" /* 560 */;
import size from "module_2" /* 2 */;

let expanded;

function _toPropertyKey(obj) {
  let StringResult = obj;
  if (typeof obj === "object") {
    StringResult = obj;
    if (StringResult) {
      const _Symbol = Symbol;
      if (undefined !== obj[Symbol.toPrimitive]) {
        const callResult = obj[Symbol.toPrimitive].call(obj, "string");
        StringResult = callResult;
        if (typeof callResult === "object") {
          const _TypeError = TypeError;
          const self = this;
          const self2 = this;
          const typeError = new TypeError("@@toPrimitive must return a primitive value.");
          throw typeError;
        }
      } else {
        const _String = String;
        StringResult = String(obj);
      }
    }
  }
  let text = StringResult;
  if (typeof StringResult !== "symbol") {
    text = `${tmp}`;
  }
  return text;
}
const useConjureProjectLinkExpansionStore = module_560.create(() => ({ expanded: {} }));
const result = size.fileFinishedImporting("modules/conjure/share/native/conjureProjectLinkExpansion.tsx");

export { useConjureProjectLinkExpansionStore };
export function isConjureProjectLinkDescriptionExpanded(arg0, applicationId) {
  let obj;
  obj = obj.getState().expanded[arg0];
  let hasItem;
  if (obj != null) {
    hasItem = obj.includes(applicationId);
  }
  return true === hasItem;
}
export function toggleConjureProjectLinkDescription(arg0, arg1) {
  let obj;
  let closure_0 = arg0;
  let closure_1 = arg1;
  obj.setState((expanded) => {
    let found;
    expanded = expanded.expanded;
    let items = expanded[closure_0];
    if (undefined === items) {
      items = [];
    }
    const items1 = [closure_0];
    const tmp3 = _objectWithoutProperties(expanded, items1.map(_toPropertyKey));
    const tmp4 = closure_1;
    if (items.includes(closure_1)) {
      found = items.filter((item) => item !== closure_1_1);
    } else {
      const items2 = [];
      items2[HermesBuiltin.arraySpread(items2, items, 0)] = tmp4;
      found = items2;
    }
    let expanded2 = tmp3;
    if (found.length > 0) {
      const obj = {};
      const merged = Object.assign(tmp3);
      obj[closure_0] = found;
      expanded2 = obj;
    }
    return { expanded: expanded2 };
  });
}
