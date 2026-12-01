// Module ID: 15757
// Function ID: 15758
// Dependencies: [15741, 15742, 15758]

// Module 15757
import _mod15741 from "module_15741" /* 15741 */;
import _mod15742 from "module_15742" /* 15742 */;
import _mod15758 from "module_15758" /* 15758 */;

const prop = _mod15741["__core-js_shared__"] || _mod15742("__core-js_shared__", {});
let versions = prop.versions;
if (!versions) {
  const items = [];
  prop.versions = items;
  versions = items;
}
const push = versions.push;
let str2 = "global";
if (_mod15758) {
  str2 = "pure";
}
push({ version: "3.41.0", mode: str2, copyright: "\u00A9 2014-2025 Denis Pushkarev (zloirock.ru)", license: "https://github.com/zloirock/core-js/blob/v3.41.0/LICENSE", source: "https://github.com/zloirock/core-js" });

export default prop;
