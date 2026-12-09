// Module ID: 16194
// Function ID: 16195
// Dependencies: [16178, 16179, 16195]

// Module 16194
import _mod16178 from "module_16178" /* 16178 */;
import _mod16179 from "module_16179" /* 16179 */;
import _mod16195 from "module_16195" /* 16195 */;

const prop = _mod16178["__core-js_shared__"] || _mod16179("__core-js_shared__", {});
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
const push = versions.push;
let str2 = "global";
if (_mod16195) {
  str2 = "pure";
}
push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;
