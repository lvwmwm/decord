// Module ID: 19231
// Function ID: 19232
// Name: conjureMarkup
// Dependencies: [19, 21, 12, 6794, 19232, 19234, 19235, 19239, 2]
// Exports: parseConjureMarkup

// Module 19231 (conjureMarkup)
import Fragment from "Fragment" /* 21 */;
import MarkupUtilsDefault from "MarkupUtils" /* 6794 */;
import conjureDeepLinks from "conjureDeepLinks" /* 19232 */;
import ConjureDeepLinkDefault from "ConjureDeepLink" /* 19234 */;
import conjureFileMentions from "conjureFileMentions" /* 19235 */;
import ConjureFileMentionDefault from "ConjureFileMention" /* 19239 */;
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
