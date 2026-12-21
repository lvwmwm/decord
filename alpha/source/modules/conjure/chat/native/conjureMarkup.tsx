// Module ID: 11056
// Function ID: 11057
// Name: conjureMarkup
// Dependencies: [19, 21, 12, 6791, 11057, 11059, 11060, 11064, 2]
// Exports: parseConjureMarkup

// Module 11056 (conjureMarkup)
import Fragment from "Fragment" /* 21 */;
import MarkupUtilsDefault from "MarkupUtils" /* 6791 */;
import conjureDeepLinks from "conjureDeepLinks" /* 11057 */;
import ConjureDeepLinkDefault from "ConjureDeepLink" /* 11059 */;
import conjureFileMentions from "conjureFileMentions" /* 11060 */;
import ConjureFileMentionDefault from "ConjureFileMention" /* 11064 */;
import react from "react" /* 19 */;
import module_12 from "module_12" /* 12 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let closure_4 = module_12.once(() => {
  let obj2;
  let obj3;
  const obj = { conjureDeepLink: obj2.createConjureDeepLinkRule((target, label, arg2) => jsx(ConjureDeepLinkDefault, { target, label }, arg2)), conjureFile: obj3.createConjureFileMentionRule((attachmentId, arg1) => jsx(ConjureFileMentionDefault, { attachmentId }, arg1)) };
  const reactParserFor = MarkupUtilsDefault.reactParserFor;
  MarkupUtilsDefault;
  const merged = Object.assign(MarkupUtilsDefault.defaultRules);
  obj2 = conjureDeepLinks;
  obj3 = conjureFileMentions;
  return reactParserFor(obj);
});
const result = size.fileFinishedImporting("modules/conjure/chat/native/conjureMarkup.tsx");

export function parseConjureMarkup() {
  const items = [...arguments];
  const tmp = closure_4();
  return tmp(...items);
}
