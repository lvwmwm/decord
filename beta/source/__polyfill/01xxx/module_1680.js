// Module ID: 1680
// Function ID: 1681
// Dependencies: [1681, 1682, 1693, 1701, 1703, 1702]

// Module 1680
import _mod1681 from "module_1681" /* 1681 */;
import _mod1682 from "module_1682" /* 1682 */;
import processStyleValue from "processStyleValue" /* 1693 */;
import registerComponentPropsBuilder from "registerComponentPropsBuilder" /* 1701 */;
import propsBuilder from "propsBuilder" /* 1702 */;
import createPropsBuilderDefault from "createPropsBuilder" /* 1703 */;

for (const key10013 in _mod1681) {
  exports[key10013] = _mod1681[key10013];
  continue;
}
for (const key10017 in _mod1682) {
  exports[key10017] = _mod1682[key10017];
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
