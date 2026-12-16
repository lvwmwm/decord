// Module ID: 19672
// Function ID: 19673
// Name: ConjureDebugLabels
// Dependencies: [1114, 4451, 19673, 2]
// Exports: analyticsMemoryValue, analyticsRoleLabel, analyticsUnavailableReason, debugEnvLabel, debugLogFilterLabel, debugYesNo, filterDebugLogs, forceCompactionStatus, isRenderableLog, sandboxRestartStatus

// Module 19672 (ConjureDebugLabels)
import intl6 from "intl" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import ConjureDebugFormat from "ConjureDebugFormat" /* 19673 */;
import size from "module_2" /* 2 */;

let log;

let closure_3 = {
  logs() {
    return _modDef4451.KtPwZU;
  },
  db() {
    return _modDef4451["7l+DFG"];
  },
  db_preview() {
    return _modDef4451.FAuffi;
  },
  runtime() {
    return _modDef4451["Gkl+ab"];
  },
  runtime_preview() {
    return _modDef4451.ynpJzv;
  },
  bot() {
    return _modDef4451["5/i0cj"];
  },
  bot_preview() {
    return _modDef4451.m2jsnw;
  }
};
const result = size.fileFinishedImporting("modules/conjure/debug/ConjureDebugLabels.tsx");

export function debugEnvLabel(env) {
  let eiAi57;
  const intl = intl6.intl;
  const string = intl.string;
  if ("preview" === env) {
    eiAi57 = _modDef4451["2yLYlG"];
  } else {
    eiAi57 = _modDef4451.eiAi57;
  }
  return string(eiAi57);
}
export function debugYesNo(connected) {
  const intl = intl6.intl;
  const string = intl.string;
  const tmp = _modDef4451;
  return string(connected ? tmp.Wv025I : tmp["7/lsFY"]);
}
export const DEBUG_LOG_FILTERS = ["all", "preview", "stable", "web"];
export function debugLogFilterLabel(id) {
  let eiAi57;
  if ("preview" !== id) {
    if ("stable" !== id) {
      if ("web" === id) {
        const intl2 = intl6.intl;
        return intl2.string(_modDef4451.IVzfVV);
      } else {
        const intl = intl6.intl;
        return intl.string(_modDef4451["Um1/8L"]);
      }
    }
  }
  const intl3 = intl6.intl;
  const string = intl3.string;
  if ("preview" === id) {
    eiAi57 = _modDef4451["2yLYlG"];
  } else {
    eiAi57 = _modDef4451.eiAi57;
  }
  return string(eiAi57);
}
export function isRenderableLog(message) {
  message = message.message;
  let tmp = typeof message === "string";
  if (typeof message === "string") {
    tmp = typeof message.level === "string";
  }
  if (tmp) {
    tmp = typeof message.ts === "string";
  }
  return tmp;
}
export function filterDebugLogs(stateFromStores, arg1, first1) {
  let closure_0 = arg1;
  const str = first1.trim();
  let closure_1 = str.toLowerCase();
  return stateFromStores.filter((log) => {
    log = log.log;
    const message = log.message;
    let tmp = typeof message === "string";
    if (typeof message === "string") {
      tmp = typeof log.level === "string";
    }
    if (tmp) {
      tmp = typeof log.ts === "string";
    }
    let tmp2 = tmp;
    if (tmp2) {
      let tmp4 = "all" === closure_0;
      if (!tmp4) {
        const obj = ConjureDebugFormat;
        tmp4 = obj.debugLogEnv(log.source) === tmp3;
      }
      if (tmp4) {
        let tmp8 = "" === closure_1;
        if (!tmp8) {
          const str3 = log.message;
          const formatted = str3.toLowerCase();
          let hasItem = formatted.includes(tmp7);
          if (!hasItem) {
            const level = log.level;
            hasItem = level.includes(tmp7);
          }
          if (!hasItem) {
            let flag;
            if (log.source != null) {
              const formatted1 = str4.toLowerCase();
              flag = formatted1.includes(tmp7);
            }
            if (flag == null) {
              flag = false;
            }
            hasItem = flag;
          }
          tmp8 = hasItem;
        }
        tmp4 = tmp8;
      }
      tmp2 = tmp4;
    }
    return tmp2;
  });
}
export function forceCompactionStatus(forceState) {
  if ("idle" === forceState) {
    const intl5 = intl6.intl;
    return intl5.string(_modDef4451.wox6Ev);
  } else if ("pending" === forceState) {
    const intl4 = intl6.intl;
    return intl4.string(_modDef4451.OcPHQ1);
  } else {
    const obj3 = ConjureDebugFormat;
    const formatObservedAtResult = obj3.formatObservedAt(forceState.observedAt);
    if ("compacted" === forceState.outcome) {
      const intl3 = tmp13(1114).intl;
      const obj2 = { time: formatObservedAtResult };
      return intl3.formatToPlainString(_modDef4451.BhRjZZ, obj2);
    } else {
      let ZoUSVK;
      let tmp2;
      if ("declined" === forceState.outcome) {
        ZoUSVK = _modDef4451["o/FKzF"];
        tmp2 = importDefault;
      } else if ("busy" === forceState.outcome) {
        ZoUSVK = _modDef4451.YZb4hK;
        tmp2 = importDefault;
      } else {
        ZoUSVK = _modDef4451.ZoUSVK;
        tmp2 = importDefault;
      }
      const intl = tmp13(1114).intl;
      let reason = forceState.reason;
      const formatToPlainString = intl.formatToPlainString;
      if (reason == null) {
        const intl2 = tmp13(1114).intl;
        reason = intl2.string(tmp2(4451)["8bqZ/R"]);
      }
      const obj = { reason, time: formatObservedAtResult };
      return formatToPlainString(ZoUSVK, obj);
    }
  }
}
export function analyticsUnavailableReason(analytics) {
  const reason = analytics.reason;
  if ("local" === reason) {
    const intl5 = intl6.intl;
    return intl5.string(_modDef4451.mUeKML);
  } else if ("unconfigured" === reason) {
    const intl4 = intl6.intl;
    return intl4.string(_modDef4451.bGefb5);
  } else if ("unauthorized" === reason) {
    const intl3 = intl6.intl;
    return intl3.string(_modDef4451.KLx6Bb);
  } else {
    let formatToPlainStringResult;
    if (null != analytics.detail) {
      const intl2 = intl6.intl;
      const obj = { detail: analytics.detail };
      formatToPlainStringResult = intl2.formatToPlainString(_modDef4451.t09Q6q, obj);
    } else {
      const intl = intl6.intl;
      formatToPlainStringResult = intl.string(_modDef4451["t+tG59"]);
    }
    return formatToPlainStringResult;
  }
}
export function analyticsMemoryValue(found) {
  let formatBytes2;
  let formatToPlainStringResult;
  let num2;
  if (null != found.memory_p50_bytes) {
    const intl = intl6.intl;
    const formatToPlainString = intl.formatToPlainString;
    const prop = _modDef4451["XO/bN4"];
    let num = found.memory_p50_bytes;
    const formatBytes = ConjureDebugFormat.formatBytes;
    ConjureDebugFormat;
    if (num == null) {
      num = 0;
    }
    const obj = { p50: formatBytes(num), p999: formatBytes2(num2) };
    num2 = found.memory_p999_bytes;
    formatBytes2 = tmp2(19673).formatBytes;
    ConjureDebugFormat;
    if (num2 == null) {
      num2 = found.memory_p50_bytes;
    }
    if (num2 == null) {
      num2 = 0;
    }
    formatToPlainStringResult = formatToPlainString(prop, obj);
  } else {
    formatToPlainStringResult = null;
  }
  return formatToPlainStringResult;
}
export function analyticsRoleLabel(role) {
  let tmp = null;
  if ("agent" !== role) {
    tmp = closure_3[role];
  }
  let stringResult = null;
  if (null != tmp) {
    const intl = intl6.intl;
    stringResult = intl.string(tmp());
  }
  return stringResult;
}
export function sandboxRestartStatus(restartState) {
  if ("idle" === restartState) {
    const intl2 = intl6.intl;
    return intl2.string(_modDef4451.mlok8D);
  } else if ("pending" === restartState) {
    const intl = intl6.intl;
    return intl.string(_modDef4451["1ugSyK"]);
  } else {
    let FiVRoT;
    const obj2 = ConjureDebugFormat;
    const formatObservedAtResult = obj2.formatObservedAt(restartState.observedAt);
    const intl3 = intl6.intl;
    const formatToPlainString = intl3.formatToPlainString;
    if ("restarted" === restartState.outcome) {
      FiVRoT = _modDef4451["76mfqO"];
    } else {
      FiVRoT = _modDef4451.FiVRoT;
    }
    let str = restartState.reason;
    if (str == null) {
      str = "";
    }
    const obj = { reason: str, time: formatObservedAtResult };
    return formatToPlainString(FiVRoT, obj);
  }
}
