// Module ID: 19143
// Function ID: 19144
// Name: conjureDeepLinks
// Dependencies: [19144, 2074, 2]
// Exports: createConjureDeepLinkRule, hasConjureDeepLinks

// Module 19143 (conjureDeepLinks)
import _modDef2074 from "module_2074" /* 2074 */;
import ConjureLiveDestinationTypes from "ConjureLiveDestinationTypes" /* 19144 */;
import size from "module_2" /* 2 */;

const regExp = new RegExp("\\[([^\\]]+)\\]\\((conjure:\\/\\/[^\\s)]+)\\)");
const regExp1 = new RegExp("^" + "\\[([^\\]]+)\\]\\((conjure:\\/\\/[^\\s)]+)\\)");
const result = size.fileFinishedImporting("modules/conjure/chat/conjureDeepLinks.tsx");

export function hasConjureDeepLinks(arr) {
  const hasItem = arr.includes(ConjureLiveDestinationTypes.CONJURE_DEEP_LINK_SCHEME) && regExp.test(arr);
  return hasItem;
}
export function createConjureDeepLinkRule(arg0) {
  let regex;
  let closure_0 = arg0;
  let obj = {
    order: _modDef2074.defaultRules.link.order - 0.5,
    requiredFirstCharacters: ["["],
    match(arg0) {
      return regex.exec(arg0);
    },
    parse(label) {
      let obj2;
      const obj = { label: label[1], target: obj2.parseConjureDeepLink(label[2]) };
      obj2 = closure_0(dependencyMap[0]);
      return obj;
    },
    react(arg0, arg1, formatInline) {
      let label;
      let target;
      ({ label, target } = arg0);
      let tmp = label;
      if (null != target) {
        tmp = label;
        if (true !== formatInline.formatInline) {
          tmp = label;
          if (false !== formatInline.allowLinks) {
            tmp = closure_0(target, label, formatInline.key);
          }
        }
      }
      return tmp;
    }
  };
  return obj;
}
