// Module ID: 15650
// Function ID: 15651
// Name: conjureCreatorByline
// Dependencies: [1113, 4370, 5274, 2]
// Exports: formatConjureCreatorByline

// Module 15650 (conjureCreatorByline)
import intl2 from "intl" /* 1113 */;
import _modDef4370 from "module_4370" /* 4370 */;
import UserUtils from "UserUtils" /* 5274 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/app_hover_card/conjureCreatorByline.tsx");

export const CONJURE_CREATOR_BYLINE_AVATAR_SIZE = 20;
export function formatConjureCreatorByline(creator) {
  let obj2;
  const intl = intl2.intl;
  const format = intl.format;
  const obj = { name: obj2.getName(creator) };
  const prop = _modDef4370["6/x9LD"];
  obj2 = UserUtils;
  return format(prop, obj);
}
