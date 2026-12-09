// Module ID: 15814
// Function ID: 15815
// Dependencies: [15798, 15799, 15815]

// Module 15814
import _mod15798 from "module_15798" /* 15798 */;
import _mod15799 from "module_15799" /* 15799 */;
import _mod15815 from "module_15815" /* 15815 */;

const prop = _mod15798["__core-js_shared__"] || _mod15799("__core-js_shared__", {});
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
const push = versions.push;
let str2 = "global";
if (_mod15815) {
  str2 = "pure";
}
push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;
