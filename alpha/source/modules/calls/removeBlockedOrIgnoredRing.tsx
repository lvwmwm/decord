// Module ID: 15882
// Function ID: 15883
// Name: removeBlockedOrIgnoredRing
// Dependencies: [109, 502, 5257, 2]
// Exports: removeBlockedOrIgnoredRing

// Module 15882 (removeBlockedOrIgnoredRing)
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import RelationshipStore from "RelationshipStore" /* 5257 */;
import size from "module_2" /* 2 */;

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
const result = size.fileFinishedImporting("modules/calls/removeBlockedOrIgnoredRing.tsx");

export function removeBlockedOrIgnoredRing(ongoing_rings) {
  const id = AuthenticationStore.getId();
  let tmp3 = ongoing_rings;
  if (null != ongoing_rings[id]) {
    tmp3 = ongoing_rings;
    if (RelationshipStore.isBlockedOrIgnored(ongoing_rings[id])) {
      const items = [id];
      tmp3 = _objectWithoutProperties(ongoing_rings, items.map(_toPropertyKey));
    }
  }
  return tmp3;
}
