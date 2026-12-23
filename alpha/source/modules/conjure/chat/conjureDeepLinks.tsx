// Module ID: 11173
// Function ID: 11174
// Name: conjureDeepLinks
// Dependencies: [11174, 2077, 2]
// Exports: createConjureDeepLinkRule, hasConjureDeepLinks, stripConjureDeepLinks

// Module 11173 (conjureDeepLinks)
import _modDef2077 from "module_2077" /* 2077 */;
import ConjureLiveDestinationTypes from "ConjureLiveDestinationTypes" /* 11174 */;
import size from "module_2" /* 2 */;

const regExp = new RegExp("\\[((?:[^\\[\\]\\n]|\\[[^\\[\\]\\n]*\\])+)\\]\\((conjure:\\/\\/[^\\s)]+)\\)|<(conjure:\\/\\/[A-Za-z0-9][^\\s`>)]*)>|(conjure:\\/\\/[A-Za-z0-9](?:[^\\s<>()[\\]`\"']*[^\\s<>()[\\]`\"'.,!?;:])?)");
const regExp1 = new RegExp("\\[((?:[^\\[\\]\\n]|\\[[^\\[\\]\\n]*\\])+)\\]\\((conjure:\\/\\/[^\\s)]+)\\)|<(conjure:\\/\\/[A-Za-z0-9][^\\s`>)]*)>|(conjure:\\/\\/[A-Za-z0-9](?:[^\\s<>()[\\]`\"']*[^\\s<>()[\\]`\"'.,!?;:])?)", "g");
const regExp2 = new RegExp("^(?:" + "\\[((?:[^\\[\\]\\n]|\\[[^\\[\\]\\n]*\\])+)\\]\\((conjure:\\/\\/[^\\s)]+)\\)|<(conjure:\\/\\/[A-Za-z0-9][^\\s`>)]*)>|(conjure:\\/\\/[A-Za-z0-9](?:[^\\s<>()[\\]`\"']*[^\\s<>()[\\]`\"'.,!?;:])?)" + ")");
const result = size.fileFinishedImporting("modules/conjure/chat/conjureDeepLinks.tsx");

export function hasConjureDeepLinks(arr) {
  const hasItem = arr.includes(ConjureLiveDestinationTypes.CONJURE_DEEP_LINK_SCHEME) && regExp.test(arr);
  return hasItem;
}
export function stripConjureDeepLinks(body) {
  let replaced = body;
  if (body.includes(ConjureLiveDestinationTypes.CONJURE_DEEP_LINK_SCHEME)) {
    replaced = body.replace(regExp1, (arg0, arg1, arg2, arg3, arg4) => {
      let trimmed = arg1;
      if (null == arg1) {
        let str = arg3;
        if (arg3 == null) {
          str = arg4;
        }
        if (str == null) {
          str = "";
        }
        const str2 = str.slice(ConjureLiveDestinationTypes.CONJURE_DEEP_LINK_SCHEME.length);
        let str3 = str2.split(/[/?#]/, 1)[0];
        if (str3 == null) {
          str3 = "";
        }
        const str5 = str3.replace(/[_-]+/g, " ");
        trimmed = str5.trim();
      }
      return trimmed;
    });
  }
  return replaced;
}
export function createConjureDeepLinkRule(arg0) {
  let regex;
  let closure_0 = arg0;
  let obj = {
    order: _modDef2077.defaultRules.autolink.order - 0.5,
    requiredFirstCharacters: ["[", "<", "c"],
    match(arg0) {
      return regex.exec(arg0);
    },
    parse(arg0) {
      let obj3;
      let str4;
      if (null != arg0[1]) {
        let obj;
        if (null != arg0[2]) {
          const obj2 = { label: arg0[1], target: obj3.parseConjureDeepLink(arg0[2]) };
          obj = obj2;
          obj3 = closure_0(dependencyMap[0]);
        }
        return obj;
      }
      let str = arg0[3];
      if (str == null) {
        str = arg0[4];
      }
      if (str == null) {
        str = "";
      }
      const str2 = str.slice(closure_0(dependencyMap[0]).CONJURE_DEEP_LINK_SCHEME.length);
      let str3 = str2.split(/[/?#]/, 1)[0];
      if (str3 == null) {
        str3 = "";
      }
      obj = { label: str4.trim(), target: null };
      str4 = str3.replace(/[_-]+/g, " ");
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
