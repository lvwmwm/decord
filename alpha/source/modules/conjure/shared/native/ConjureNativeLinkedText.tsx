// Module ID: 19026
// Function ID: 19027
// Name: ConjureNativeLinkedText
// Dependencies: [19, 21, 19027, 19036, 19037, 5725, 2]
// Exports: conjureLinkedNodes, default

// Module 19026 (ConjureNativeLinkedText)
import Fragment from "Fragment" /* 21 */;
import Text_Text from "Text/Text" /* 5725 */;
import conjureMarkup from "conjureMarkup" /* 19027 */;
import conjureLinkifyBareDomains from "conjureLinkifyBareDomains" /* 19036 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let tmp;
const conjureShortLinks = tmp(19037);
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/conjure/shared/native/ConjureNativeLinkedText.tsx");

export default function ConjureNativeLinkedText(color) {
  let linkifyBareDomains;
  let parseConjureMarkup;
  let shortLinks;
  let shortenConjureLinksResult;
  let text;
  let variant;
  ({ text, variant, shortLinks } = color);
  color = color.color;
  if (shortLinks === undefined) {
    shortLinks = false;
  }
  const obj = { variant, color, children: parseConjureMarkup(linkifyBareDomains(shortenConjureLinksResult), true, { allowLinks: true, linkVariant: variant }) };
  const Text = Text_Text.Text;
  const tmp = jsx;
  if (shortLinks === undefined) {
    shortLinks = false;
  }
  parseConjureMarkup = conjureMarkup.parseConjureMarkup;
  conjureMarkup;
  shortenConjureLinksResult = text;
  linkifyBareDomains = conjureLinkifyBareDomains.linkifyBareDomains;
  conjureLinkifyBareDomains;
  if (shortLinks) {
    const tmp2Result4 = conjureShortLinks;
    shortenConjureLinksResult = tmp2Result4.shortenConjureLinks(text);
  }
  return tmp(Text, obj);
};
export function conjureLinkedNodes(hint, linkVariant, shortLinks) {
  let flag = shortLinks;
  if (shortLinks === undefined) {
    flag = false;
  }
  const parseConjureMarkup = conjureMarkup.parseConjureMarkup;
  conjureMarkup;
  let shortenConjureLinksResult = hint;
  const linkifyBareDomains = conjureLinkifyBareDomains.linkifyBareDomains;
  conjureLinkifyBareDomains;
  if (flag) {
    const tmpResult = conjureShortLinks;
    shortenConjureLinksResult = tmpResult.shortenConjureLinks(hint);
  }
  const obj = { allowLinks: true, linkVariant };
  return parseConjureMarkup(linkifyBareDomains(shortenConjureLinksResult), true, obj);
}
