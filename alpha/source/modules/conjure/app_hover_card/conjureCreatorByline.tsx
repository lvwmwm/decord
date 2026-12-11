// Module ID: 15858
// Function ID: 15859
// Name: conjureCreatorByline
// Dependencies: [1113, 4379, 5293, 2]
// Exports: formatConjureCreatorByline

// Module 15858 (conjureCreatorByline)
import intl2 from "intl" /* 1113 */;
import _modDef4379 from "module_4379" /* 4379 */;
import UserUtils from "UserUtils" /* 5293 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/app_hover_card/conjureCreatorByline.tsx");

export const CONJURE_CREATOR_BYLINE_AVATAR_SIZE = 20;
export function formatConjureCreatorByline(creator) {
  let obj2;
  const intl = intl2.intl;
  const format = intl.format;
  const obj = { name: obj2.getName(creator) };
  const prop = _modDef4379["6/x9LD"];
  obj2 = UserUtils;
  return format(prop, obj);
}
