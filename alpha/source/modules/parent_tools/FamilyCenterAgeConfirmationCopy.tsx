// Module ID: 17078
// Function ID: 17079
// Name: FamilyCenterAgeConfirmationCopy
// Dependencies: [1114, 2892, 3708, 2]
// Exports: getParentAgeLockoutCopy, getTeenViewNoticeCopy

// Module 17078 (FamilyCenterAgeConfirmationCopy)
import intl4 from "intl" /* 1114 */;
import _modDef2892 from "module_2892" /* 2892 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/FamilyCenterAgeConfirmationCopy.tsx");

export function getParentAgeLockoutCopy(arg0) {
  let intl;
  let string;
  let tmp;
  const obj = { title: intl.string(_modDef2892["0XMcJf"]), description: string(arg0 ? tmp["m/it2X"] : tmp["6mjjuF"]) };
  intl = intl4.intl;
  const intl2 = intl4.intl;
  string = intl2.string;
  tmp = _modDef2892;
  return obj;
}
export function getTeenViewNoticeCopy(arg0, handleConfirmAge) {
  let bFUXIH;
  let formatResult;
  let stringResult;
  let tmp5;
  const intl = intl4.intl;
  const string = intl.string;
  const tmp4 = _modDef2892;
  if (arg0) {
    bFUXIH = tmp4.asr1ST;
    tmp5 = tmp3;
  } else {
    bFUXIH = tmp4.bFUXIH;
    tmp5 = tmp3;
  }
  const obj = { title: string(bFUXIH), message: formatResult, actionText: stringResult };
  const intl2 = tmp(1114).intl;
  if (arg0) {
    const obj2 = { handleOnConfirmAgeHook: handleConfirmAge };
    formatResult = intl2.format(tmp5(2892).aN87O7, obj2);
  } else {
    formatResult = intl2.string(tmp5(2892).Gf6Bxb);
  }
  stringResult = null;
  if (!arg0) {
    const intl3 = tmp(1114).intl;
    stringResult = intl3.string(tmp5(3708)["cI+bc/"]);
  }
  return obj;
}
