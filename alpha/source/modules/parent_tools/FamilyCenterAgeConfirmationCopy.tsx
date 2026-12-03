// Module ID: 16612
// Function ID: 16613
// Name: FamilyCenterAgeConfirmationCopy
// Dependencies: [1112, 2903, 3612, 2]
// Exports: getParentAgeLockoutCopy, getTeenViewNoticeCopy

// Module 16612 (FamilyCenterAgeConfirmationCopy)
import intl4 from "intl" /* 1112 */;
import _modDef2903 from "module_2903" /* 2903 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/FamilyCenterAgeConfirmationCopy.tsx");

export function getParentAgeLockoutCopy(arg0) {
  let intl;
  let string;
  let tmp;
  const obj = { title: intl.string(_modDef2903.BQFHXW), description: string(arg0 ? tmp["m/it2X"] : tmp["6mjjuF"]) };
  intl = intl4.intl;
  const intl2 = intl4.intl;
  string = intl2.string;
  tmp = _modDef2903;
  return obj;
}
export function getTeenViewNoticeCopy(arg0, handleConfirmAge) {
  let formatResult;
  let intl;
  let stringResult;
  const obj = { title: intl.string(_modDef2903.eLbAHJ), message: formatResult, actionText: stringResult };
  intl = intl4.intl;
  const intl2 = intl4.intl;
  if (arg0) {
    const obj2 = { handleOnConfirmAgeHook: handleConfirmAge };
    formatResult = intl2.format(tmp3(2903).aN87O7, obj2);
  } else {
    formatResult = intl2.string(tmp3(2903).Gf6Bxb);
  }
  stringResult = null;
  if (!arg0) {
    const intl3 = intl4.intl;
    stringResult = intl3.string(tmp3(3612)["cI+bc/"]);
  }
  return obj;
}
