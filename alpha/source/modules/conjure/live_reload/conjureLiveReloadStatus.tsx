// Module ID: 18960
// Function ID: 18961
// Name: conjureLiveReloadStatus
// Dependencies: [4340, 1113, 2]
// Exports: liveReloadDescription, liveReloadDirection, liveReloadSettledDirection

// Module 18960 (conjureLiveReloadStatus)
import intl4 from "intl" /* 1113 */;
import _modDef4340 from "module_4340" /* 4340 */;
import size from "module_2" /* 2 */;

function liveReloadProgress(phase, step) {
  let NeoP8L;
  let num2;
  let string;
  let stringResult;
  let tmp = arg2;
  if (arg2 === undefined) {
    tmp = null;
  }
  let str = "enable";
  if ("starting" !== phase) {
    let tmp3;
    if ("stopping" === phase) {
      tmp3 = "disable";
    } else {
      tmp3 = null;
    }
    str = tmp3;
  }
  let tmp4 = str;
  if (str == null) {
    tmp4 = tmp;
  }
  if (null == tmp4) {
    return null;
  } else {
    let str6 = "reload";
    if (null != str) {
      let tmp5 = step;
      if ("starting" !== phase) {
        let str4 = "snapshot";
        if ("stopping" === phase) {
          str4 = "stopping";
        }
        tmp5 = str4;
      }
      str6 = tmp5;
    }
    obj = { direction: tmp4, title: string(NeoP8L), stepLabel: stringResult, stepIndex: num2, stepCount: closure_3[tmp4].length };
    const intl = intl4.intl;
    string = intl.string;
    const tmp7 = require;
    if ("enable" === tmp4) {
      NeoP8L = _modDef4340.NeoP8L;
    } else {
      NeoP8L = _modDef4340["3+DCLs"];
    }
    stringResult = null;
    if (null != str6) {
      const intl2 = tmp7(1113).intl;
      stringResult = intl2.string(obj[str6]);
    }
    num2 = 0;
    if (null != str6) {
      const _Math = Math;
      num2 = Math.max(0, arr.indexOf(str6));
    }
    return obj;
  }
}
let closure_3 = { enable: ["sandbox", "files", "packages", "prepare", "build", "server", "reload"], disable: ["snapshot", "stopping", "reload"] };
let obj = { sandbox: _modDef4340.wYBwzU, files: _modDef4340["5hvVF1"], packages: _modDef4340.DKR23W, prepare: _modDef4340.qc4VkW, build: _modDef4340.ZcJIE6, server: _modDef4340.mAXkyS, stopping: _modDef4340.dI8HGD, snapshot: _modDef4340.E3ZRQo, reload: _modDef4340.ZWcCXh };
const result = size.fileFinishedImporting("modules/conjure/live_reload/conjureLiveReloadStatus.tsx");

export function liveReloadDirection(arg0) {
  let str = "enable";
  if ("starting" !== arg0) {
    let tmp;
    if ("stopping" === arg0) {
      tmp = "disable";
    } else {
      tmp = null;
    }
    str = tmp;
  }
  return str;
}
export function liveReloadSettledDirection(arg0, arg1) {
  let str = "enable";
  if ("live" !== arg0) {
    let tmp;
    if ("idle" === arg0) {
      tmp = "disable";
    } else {
      tmp = null;
      if ("error" === arg0) {
        tmp = null;
      }
    }
    str = tmp;
  }
  return str;
}
export { liveReloadProgress };
export function liveReloadDescription(stateFromStores) {
  const intl = intl4.intl;
  const stringResult = intl.string(_modDef4340.xjblZt);
  if ("error" === stateFromStores.phase) {
    const intl3 = tmp(1113).intl;
    const formatToPlainString = intl3.formatToPlainString;
    const enabled = stateFromStores.enabled;
    const tmp3Result = _modDef4340;
    let str6 = stateFromStores.error;
    const tmp9 = enabled ? tmp3Result["9YJAIN"] : tmp3Result.JUqlqE;
    if (str6 == null) {
      str6 = "";
    }
    obj = { error: str6 };
    return formatToPlainString(tmp9, obj);
  } else {
    let combined;
    const tmp12 = liveReloadProgress(stateFromStores.phase, stateFromStores.step);
    if (null != tmp12) {
      let title;
      if (null == tmp12.stepLabel) {
        title = tmp12.title;
      } else {
        const _HermesInternal2 = HermesInternal;
        title = "" + tmp12.title + " \u00B7 " + tmp12.stepLabel;
      }
      combined = title;
    } else {
      combined = stringResult;
      if ("idle" === stateFromStores.phase) {
        combined = stringResult;
        if (stateFromStores.enabled) {
          const intl2 = tmp(1113).intl;
          const _HermesInternal = HermesInternal;
          combined = "" + intl2.string(tmp3(4340).gCey7s) + " \u00B7 " + stringResult;
        }
      }
    }
    return combined;
  }
}
