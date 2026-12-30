// Module ID: 11196
// Function ID: 11197
// Name: conjureMarkup
// Dependencies: [19, 21, 12, 6890, 11197, 11199, 11200, 11203, 2]
// Exports: parseConjureMarkup

// Module 11196 (conjureMarkup)
import Fragment from "Fragment" /* 21 */;
import MarkupUtilsDefault from "MarkupUtils" /* 6890 */;
import conjureDeepLinks from "conjureDeepLinks" /* 11197 */;
import ConjureDeepLinkDefault from "ConjureDeepLink" /* 11199 */;
import conjureFileMentions from "conjureFileMentions" /* 11200 */;
import ConjureFileMentionDefault from "ConjureFileMention" /* 11203 */;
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
