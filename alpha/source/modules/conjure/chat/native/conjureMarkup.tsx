// Module ID: 11170
// Function ID: 11171
// Name: conjureMarkup
// Dependencies: [19, 21, 12, 6887, 11171, 11173, 11174, 11178, 2]
// Exports: parseConjureMarkup

// Module 11170 (conjureMarkup)
import Fragment from "Fragment" /* 21 */;
import MarkupUtilsDefault from "MarkupUtils" /* 6887 */;
import conjureDeepLinks from "conjureDeepLinks" /* 11171 */;
import ConjureDeepLinkDefault from "ConjureDeepLink" /* 11173 */;
import conjureFileMentions from "conjureFileMentions" /* 11174 */;
import ConjureFileMentionDefault from "ConjureFileMention" /* 11178 */;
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
