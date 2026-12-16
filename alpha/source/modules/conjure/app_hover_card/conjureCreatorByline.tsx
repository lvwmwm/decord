// Module ID: 15999
// Function ID: 16000
// Name: conjureCreatorByline
// Dependencies: [1114, 4451, 5365, 2]
// Exports: formatConjureCreatorByline

// Module 15999 (conjureCreatorByline)
import intl2 from "intl" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import UserUtils from "UserUtils" /* 5365 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/app_hover_card/conjureCreatorByline.tsx");

export const CONJURE_CREATOR_BYLINE_AVATAR_SIZE = 20;
export function formatConjureCreatorByline(creator) {
  let obj2;
  const intl = intl2.intl;
  const format = intl.format;
  const obj = { name: obj2.getName(creator) };
  const prop = _modDef4451["6/x9LD"];
  obj2 = UserUtils;
  return format(prop, obj);
}
