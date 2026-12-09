// Module ID: 15816
// Function ID: 15817
// Name: conjureCreatorByline
// Dependencies: [1113, 4345, 5259, 2]
// Exports: formatConjureCreatorByline

// Module 15816 (conjureCreatorByline)
import intl2 from "intl" /* 1113 */;
import _modDef4345 from "module_4345" /* 4345 */;
import UserUtils from "UserUtils" /* 5259 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/app_hover_card/conjureCreatorByline.tsx");

export const CONJURE_CREATOR_BYLINE_AVATAR_SIZE = 20;
export function formatConjureCreatorByline(creator) {
  let obj2;
  const intl = intl2.intl;
  const format = intl.format;
  const obj = { name: obj2.getName(creator) };
  const prop = _modDef4345["6/x9LD"];
  obj2 = UserUtils;
  return format(prop, obj);
}
