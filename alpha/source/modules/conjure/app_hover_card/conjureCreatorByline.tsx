// Module ID: 11573
// Function ID: 11574
// Name: conjureCreatorByline
// Dependencies: [1112, 4246, 5100, 2]
// Exports: formatConjureCreatorByline

// Module 11573 (conjureCreatorByline)
import intl2 from "intl" /* 1112 */;
import _modDef4246 from "module_4246" /* 4246 */;
import UserUtils from "UserUtils" /* 5100 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/app_hover_card/conjureCreatorByline.tsx");

export const CONJURE_CREATOR_BYLINE_AVATAR_SIZE = 20;
export function formatConjureCreatorByline(creator) {
  let obj2;
  const intl = intl2.intl;
  const format = intl.format;
  const obj = { name: obj2.getName(creator) };
  const prop = _modDef4246["6/x9LD"];
  obj2 = UserUtils;
  return format(prop, obj);
}
