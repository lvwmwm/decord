// Module ID: 19288
// Function ID: 19289
// Name: ConjureStatusLabels
// Dependencies: [4381, 1113, 7866, 2]
// Exports: connectionLabel, isPublishLineSwitch, isRecallingLine, recallingLine, runesUsedLabels, thinkingLine

// Module 19288 (ConjureStatusLabels)
import intl9 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import ConjureUsageTypes from "ConjureUsageTypes" /* 7866 */;
import size from "module_2" /* 2 */;

function thinkingLabel(saving) {
  let activity;
  let compacting;
  let xnCAaP;
  ({ activity, compacting } = saving);
  if (compacting === undefined) {
    compacting = false;
  }
  let flag = saving.saving;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = saving.restoring;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let flag3 = saving.remixing;
  if (flag3 === undefined) {
    flag3 = false;
  }
  let flag4 = saving.recalling;
  if (flag4 === undefined) {
    flag4 = false;
  }
  let flag5 = saving.controlling;
  if (flag5 === undefined) {
    flag5 = false;
  }
  let flag6 = saving.publishPending;
  if (flag6 === undefined) {
    flag6 = false;
  }
  let flag7 = saving.publishing;
  if (flag7 === undefined) {
    flag7 = false;
  }
  let flag8 = saving.publishAdds;
  if (flag8 === undefined) {
    flag8 = false;
  }
  const tmp = null != activity && "end" !== activity.phase;
  if (flag5) {
    xnCAaP = _modDef4381["1jqaAc"];
  } else if (flag6) {
    const tmp15 = _modDef4381;
    xnCAaP = flag8 ? tmp15["igiq+L"] : tmp15.xCdlEF;
  } else if (flag7) {
    const tmp12 = _modDef4381;
    xnCAaP = flag8 ? tmp12.ygxMYI : tmp12.Rhx0rn;
  } else if (flag2) {
    xnCAaP = _modDef4381.M4KI5F;
  } else if (flag3) {
    xnCAaP = _modDef4381.j8tmjK;
  } else if (flag4) {
    xnCAaP = items[0];
  } else {
    const tmp4 = _modDef4381;
    if (flag) {
      xnCAaP = tmp4.mKK6wB;
    } else if (compacting) {
      xnCAaP = tmp4.xnCAaP;
    } else {
      xnCAaP = tmp ? tmp4.izrt52 : tmp4.L9EDub;
    }
  }
  return xnCAaP;
}
const items = [_modDef4381["AX+5lk"], _modDef4381.VAU6A7, _modDef4381["1emysd"], _modDef4381.EXHX3L, _modDef4381.ChslmX];
const result = size.fileFinishedImporting("modules/conjure/agent_activity/ConjureStatusLabels.tsx");

export const INDICATOR_PASS_MS = 1000;
export const INDICATOR_PASS_STAGGER_MS = 1800;
export const RECALLING_LINES = items;
export function isPublishLineSwitch(line, arg1) {
  const intl = intl9.intl;
  let tmp4 = line === intl.string(_modDef4381.xCdlEF);
  if (!tmp4) {
    const intl2 = tmp(1113).intl;
    tmp4 = line === intl2.string(tmp3(4381)["igiq+L"]);
  }
  if (!tmp4) {
    const intl3 = tmp(1113).intl;
    tmp4 = line === intl3.string(tmp3(4381).Rhx0rn);
  }
  if (!tmp4) {
    const intl4 = tmp(1113).intl;
    tmp4 = line === intl4.string(tmp3(4381).ygxMYI);
  }
  const intl5 = tmp(1113).intl;
  let tmp5 = arg1 === intl5.string(tmp3(4381).xCdlEF);
  if (!tmp5) {
    const intl6 = tmp(1113).intl;
    tmp5 = arg1 === intl6.string(tmp3(4381)["igiq+L"]);
  }
  if (!tmp5) {
    const intl7 = tmp(1113).intl;
    tmp5 = arg1 === intl7.string(tmp3(4381).Rhx0rn);
  }
  if (!tmp5) {
    const intl8 = tmp(1113).intl;
    tmp5 = arg1 === intl8.string(tmp3(4381).ygxMYI);
  }
  return tmp4 !== tmp5;
}
export function recallingLine(current) {
  const intl = intl9.intl;
  return intl.string(items[current % items.length]);
}
export function isRecallingLine(current) {
  let closure_0 = current;
  return items.some((item) => {
    const intl = intl9.intl;
    return intl.string(item) === current;
  });
}
export function connectionLabel(stateFromStores8) {
  if ("connecting" === stateFromStores8) {
    const intl3 = intl9.intl;
    return intl3.string(_modDef4381["ECl+Dx"]);
  } else if ("closed" === stateFromStores8) {
    const intl2 = intl9.intl;
    return intl2.string(_modDef4381.mQZSp1);
  } else if ("failed" === stateFromStores8) {
    const intl = intl9.intl;
    return intl.string(_modDef4381.xzJSZ6);
  }
}
export { thinkingLabel };
export function thinkingLine(saving) {
  const intl = intl9.intl;
  return intl.string(thinkingLabel(saving));
}
export function runesUsedLabels(projectUsage) {
  let formatToPlainString;
  let gMuw5d;
  let intl2;
  let obj3;
  const obj = ConjureUsageTypes;
  const runesFromUsdResult = obj.runesFromUsd(projectUsage.cost_usd);
  const obj2 = { text: formatToPlainString(gMuw5d, obj3), aria: intl2.formatToPlainString(_modDef4381.Z4LvGa, obj4) };
  const intl = intl9.intl;
  formatToPlainString = intl.formatToPlainString;
  obj3 = { mana: runesFromUsdResult.toLocaleString() };
  gMuw5d = _modDef4381.gMuw5d;
  intl2 = intl9.intl;
  return obj2;
}
