// Module ID: 15580
// Function ID: 15581
// Name: conjureCreatorByline
// Dependencies: [1112, 4356, 5210, 2]
// Exports: formatConjureCreatorByline

// Module 15580 (conjureCreatorByline)
import intl2 from "intl" /* 1112 */;
import _modDef4356 from "module_4356" /* 4356 */;
import UserUtils from "UserUtils" /* 5210 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/app_hover_card/conjureCreatorByline.tsx");

export const CONJURE_CREATOR_BYLINE_AVATAR_SIZE = 20;
export function formatConjureCreatorByline(creator) {
  let obj2;
  const intl = intl2.intl;
  const format = intl.format;
  const obj = { name: obj2.getName(creator) };
  const prop = _modDef4356["6/x9LD"];
  obj2 = UserUtils;
  return format(prop, obj);
}
