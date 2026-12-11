// Module ID: 15878
// Function ID: 15879
// Name: conjureCreatorByline
// Dependencies: [1113, 4381, 5297, 2]
// Exports: formatConjureCreatorByline

// Module 15878 (conjureCreatorByline)
import intl2 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import UserUtils from "UserUtils" /* 5297 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/app_hover_card/conjureCreatorByline.tsx");

export const CONJURE_CREATOR_BYLINE_AVATAR_SIZE = 20;
export function formatConjureCreatorByline(creator) {
  let obj2;
  const intl = intl2.intl;
  const format = intl.format;
  const obj = { name: obj2.getName(creator) };
  const prop = _modDef4381["6/x9LD"];
  obj2 = UserUtils;
  return format(prop, obj);
}
