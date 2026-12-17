// Module ID: 1679
// Function ID: 1680
// Dependencies: [1680, 1681, 1692, 1700, 1702, 1701]

// Module 1679
import _mod1680 from "module_1680" /* 1680 */;
import _mod1681 from "module_1681" /* 1681 */;
import processStyleValue from "processStyleValue" /* 1692 */;
import registerComponentPropsBuilder from "registerComponentPropsBuilder" /* 1700 */;
import propsBuilder from "propsBuilder" /* 1701 */;
import createPropsBuilderDefault from "createPropsBuilder" /* 1702 */;

for (const key10013 in _mod1680) {
  exports[key10013] = _mod1680[key10013];
  continue;
}
for (const key10017 in _mod1681) {
  exports[key10017] = _mod1681[key10017];
  continue;
}
for (const key10021 in processStyleValue) {
  exports[key10021] = processStyleValue[key10021];
  continue;
}
for (const key10025 in registerComponentPropsBuilder) {
  exports[key10025] = registerComponentPropsBuilder[key10025];
  continue;
}

export const createPropsBuilder = createPropsBuilderDefault;
export const stylePropsBuilder = propsBuilder.stylePropsBuilder;
