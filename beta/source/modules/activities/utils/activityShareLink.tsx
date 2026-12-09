// Module ID: 16315
// Function ID: 16316
// Name: activityShareLink
// Dependencies: [5807, 1382, 1113, 2]
// Exports: resolveActivityShareMessageContent

// Module 16315 (activityShareLink)
import URLUtilsDefault from "URLUtils" /* 1382 */;
import findCodedLinks from "findCodedLinks" /* 5807 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c0;

const items = [findCodedLinks.parseQuestsEmbedCode];
const result = size.fileFinishedImporting("modules/activities/utils/activityShareLink.tsx");

export function resolveActivityShareMessageContent(str, name, link) {
  _require = false;
  const replaced = str.replaceAll(URLUtilsDefault.URL_REGEX, (arg0) => {
    let closure_0 = arg0;
    const someResult = items.some((fn) => null != fn(closure_0));
    if (someResult) {
      c0 = true;
    }
    let combined = arg0;
    if (!someResult) {
      const _HermesInternal = HermesInternal;
      combined = "`" + arg0 + "`";
    }
    return combined;
  });
  let combined = replaced;
  if (!_require) {
    const intl = require("intl").intl;
    let _HermesInternal = HermesInternal;
    const obj = { applicationName: name.name, link };
    combined = "" + replaced + "\n\n" + intl.formatToMarkdownString(require("intl").t.dZJpdG, obj);
  }
  return combined;
}
