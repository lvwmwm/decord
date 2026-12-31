// Module ID: 16883
// Function ID: 16884
// Dependencies: [16867, 16868, 16884]

// Module 16883
import _mod16867 from "module_16867" /* 16867 */;
import _mod16868 from "module_16868" /* 16868 */;
import _mod16884 from "module_16884" /* 16884 */;

const prop = _mod16867["__core-js_shared__"] || _mod16868("__core-js_shared__", {});
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
const push = versions.push;
let str2 = "global";
if (_mod16884) {
  str2 = "pure";
}
push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;
