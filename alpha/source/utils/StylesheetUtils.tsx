// Module ID: 15852
// Function ID: 15853
// Name: StylesheetUtils
// Dependencies: [2157, 2]
// Exports: getClass

// Module 15852 (StylesheetUtils)
import StringUtils from "StringUtils" /* 2157 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("utils/StylesheetUtils.tsx");

export function getClass(arg0, arg1) {
  const substr = [...arguments].slice();
  const tmp = arg0["" + arg1 + substr.reduce(substr, (acc, item) => {
    const obj = StringUtils;
    return acc + obj.upperCaseFirstChar(item);
  }, "")];
  return null != tmp ? tmp : undefined;
}
