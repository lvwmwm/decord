// Module ID: 16896
// Function ID: 16897
// Name: FamilyCenterAgeConfirmationCopy
// Dependencies: [1113, 2879, 3633, 2]
// Exports: getParentAgeLockoutCopy, getTeenViewNoticeCopy

// Module 16896 (FamilyCenterAgeConfirmationCopy)
import intl4 from "intl" /* 1113 */;
import _modDef2879 from "module_2879" /* 2879 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/FamilyCenterAgeConfirmationCopy.tsx");

export function getParentAgeLockoutCopy(arg0) {
  let intl;
  let string;
  let tmp;
  const obj = { title: intl.string(_modDef2879.BQFHXW), description: string(arg0 ? tmp["m/it2X"] : tmp["6mjjuF"]) };
  intl = intl4.intl;
  const intl2 = intl4.intl;
  string = intl2.string;
  tmp = _modDef2879;
  return obj;
}
export function getTeenViewNoticeCopy(arg0, handleConfirmAge) {
  let formatResult;
  let intl;
  let stringResult;
  const obj = { title: intl.string(_modDef2879.eLbAHJ), message: formatResult, actionText: stringResult };
  intl = intl4.intl;
  const intl2 = intl4.intl;
  if (arg0) {
    const obj2 = { handleOnConfirmAgeHook: handleConfirmAge };
    formatResult = intl2.format(tmp3(2879).aN87O7, obj2);
  } else {
    formatResult = intl2.string(tmp3(2879).Gf6Bxb);
  }
  stringResult = null;
  if (!arg0) {
    const intl3 = intl4.intl;
    stringResult = intl3.string(tmp3(3633)["cI+bc/"]);
  }
  return obj;
}
