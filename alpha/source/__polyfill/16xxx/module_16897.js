// Module ID: 16897
// Function ID: 16898
// Dependencies: [16881, 16882, 16898]

// Module 16897
import _mod16881 from "module_16881" /* 16881 */;
import _mod16882 from "module_16882" /* 16882 */;
import _mod16898 from "module_16898" /* 16898 */;

const prop = _mod16881["__core-js_shared__"] || _mod16882("__core-js_shared__", {});
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
const push = versions.push;
let str2 = "global";
if (_mod16898) {
  str2 = "pure";
}
push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;
