// Module ID: 6620
// Function ID: 6621
// Name: RunningGameDetectionTransforms
// Dependencies: [32, 6505, 2]
// Exports: assignNativeProcessObserverIds, buildObservableGames, buildObservedApplicationIndex, filterNativeRunningGames, normalizeRunningGame

// Module 6620 (RunningGameDetectionTransforms)
import flow_Client from "flow/Client" /* 6505 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

let dependencyMap, set;

function findMatchingObservedApplication(name, observedApplicationIndex) {
  let str9;
  let tmp8;
  const byName = observedApplicationIndex.byName;
  let str2;
  const get = byName.get;
  if (name.name != null) {
    str2 = str.toLowerCase();
  }
  if (str2 == null) {
    str2 = "";
  }
  const value = get(str2);
  if (null != value) {
    return value;
  } else {
    let str7;
    if (null != name.exeName) {
      if ("" !== name.exeName) {
        str7 = name.exeName;
      }
      const byExecutable = observedApplicationIndex.byExecutable;
      const value2 = byExecutable.get(str7.toLowerCase());
      if (null != value2) {
        return value2;
      } else {
        const byExecutable2 = observedApplicationIndex.byExecutable;
        const obj2 = byExecutable2[Symbol.iterator]();
        while (obj2 !== undefined) {
          [str9, tmp8] = tmp4;
          let str10 = name.exePath;
          let formatted = str10.toLowerCase();
          let arr3 = formatted;
          let formatted1 = str9.toLowerCase();
          let arr4 = formatted1;
          if (formatted.endsWith(formatted1)) {
            let diff = arr3.length - arr4.length;
            let tmp13 = diff;
            if (0 !== diff) {
            }
            obj2.return();
            return tmp8;
          }
          continue;
        }
        return null;
      }
    }
    const str4 = name.exePath;
    const parts = str4.split("/");
    const str6 = parts.pop();
    str7 = undefined;
    if (str6 != null) {
      const parts1 = str6.split("\\");
      str7 = parts1.pop();
    }
    if (str7 == null) {
      str7 = "";
    }
  }
}
let result = size.fileFinishedImporting("modules/game_detection/RunningGameDetectionTransforms.tsx");

export function buildObservedApplicationIndex(arr) {
  let byName = new Map();
  const byExecutable = new Map();
  let item = arr.forEach((name) => {
    byName = name;
    let str = name.name;
    let result = byName.set(str.toLowerCase(), name);
    let executables = name.executables;
    if (executables == null) {
      executables = [];
    }
    const item = executables.forEach((name) => {
      const str = name.name;
      const result = byExecutable.set(str.toLowerCase(), name);
    });
  });
  return { byName, byExecutable };
}
export { findMatchingObservedApplication };
export function buildObservableGames(arg0) {
  let nonGames;
  let observedApplications;
  ({ nonGames, observedApplications, observedApplicationIndex: require } = arg0);
  const items = [];
  let found = items;
  set = new Set();
  const items1 = [...observedApplications];
  let item = items1.forEach((executables) => {
    let arr = null != executables.executables ? executables.executables : [];
    let obj = {};
    const item = arr.forEach((arguments) => {
      let str = "null";
      if (null != arguments.arguments) {
        str = "null";
        if (arguments.arguments.length > 0) {
          str = arguments.arguments;
        }
      }
      if (null == obj[str]) {
        obj[str] = [];
      }
      const arr = obj[str];
      arr.push(arguments.name);
      if (arguments.isLauncher) {
        set.add(arguments.name);
      }
    });
    if (Object.keys(obj).length > 0) {
      const _Object = Object;
      const keys = Object.keys(obj);
      const item1 = keys.forEach((item) => {
        let thirdPartySkus;
        let tmp3;
        obj = { name: executables.name, id: executables.id, executables: obj[item], cmdLine: tmp3, thirdPartySkus };
        tmp3 = null;
        const push = found.push;
        const tmp2 = executables;
        if ("null" !== item) {
          tmp3 = item;
        }
        thirdPartySkus = tmp2.thirdPartySkus;
        if (thirdPartySkus == null) {
          thirdPartySkus = [];
        }
        return push(obj);
      });
    } else {
      let thirdPartySkus = executables.thirdPartySkus;
      if (thirdPartySkus == null) {
        thirdPartySkus = [];
      }
      if (thirdPartySkus.length > 0) {
        let tmp2 = obj;
        const obj3 = { name: null, id: null, executables: [], cmdLine: null, thirdPartySkus };
        ({ name: obj2.name, id: obj2.id } = executables);
        obj.push(obj3);
      }
    }
  });
  let obj = { observableGames: found, executablesWithLaunchers: set };
  found = items.filter((executables) => {
    let tmp = null != executables.executables && executables.executables.length > 0;
    if (!tmp) {
      tmp = null != executables.thirdPartySkus && executables.thirdPartySkus.length > 0;
      const tmp2 = null != executables.thirdPartySkus && executables.thirdPartySkus.length > 0;
    }
    return tmp;
  });
  return obj;
}
export function assignNativeProcessObserverIds(arr) {
  let sum;
  const idToApplicationId = {};
  dependencyMap = 0;
  const obj2 = {
    entries: arr.map((id) => {
      let obj;
      dependencyMap = dependencyMap + 1;
      if (null != id.id) {
        obj[dependencyMap] = id.id;
      }
      obj = { cmdline: id.cmdLine, id: dependencyMap };
      const merged = Object.assign(id);
      return obj;
    }),
    idToApplicationId
  };
  return obj2;
}
export function normalizeRunningGame(id, id2) {
  let UNKNOWN;
  let _parseInt;
  let flag;
  let name;
  let name2;
  let pidPath;
  let sandboxed;
  let str2;
  let windowHandle;
  let str = id.id;
  if (str == null) {
    str = "";
  }
  const obj = { id: id2[str], nativeProcessObserverId: _parseInt(str2, 10), name, origGameName: null, processName: name2, hidden: null, elevated: null, sandboxed, lastFocused: null, exePath: null, exeName: null, cmdLine: null, distributor: null, sku: null, pid: null, pidPath, gameMetadata: null, windowHandle, fullscreenType: UNKNOWN, isLauncher: flag, executableFingerprint: id.executableFingerprint };
  str2 = id.id;
  _parseInt = parseInt;
  if (str2 == null) {
    str2 = "";
  }
  name = id.gameName;
  if (name == null) {
    name = id.name;
  }
  ({ origGameName: obj.origGameName, name: name2 } = id);
  if (name2 == null) {
    name2 = "";
  }
  ({ hidden: obj.hidden, elevated: obj.elevated, sandboxed } = id);
  if (sandboxed == null) {
    sandboxed = false;
  }
  ({ lastFocused: obj.lastFocused, exePath: obj.exePath, exeName: obj.exeName, cmdLine: obj.cmdLine, distributor: obj.distributor, sku: obj.sku, pid: obj.pid, pidPath } = id);
  if (pidPath == null) {
    pidPath = [];
  }
  ({ gameMetadata: obj.gameMetadata, windowHandle } = id);
  if (windowHandle == null) {
    windowHandle = null;
  }
  UNKNOWN = id.fullscreenType;
  if (UNKNOWN == null) {
    UNKNOWN = flow_Client.RunningProcessFullscreenType.UNKNOWN;
  }
  flag = id.isLauncher;
  if (flag == null) {
    flag = false;
  }
  return obj;
}
export function filterNativeRunningGames(arg0, isNonGame) {
  let isLauncher;
  let matchedPattern;
  let obj5;
  let obj8;
  let streamerTool;
  const games = [];
  const nonGames = [];
  const observedApps = [];
  const launchers = {};
  const debugEntries = [];
  const iter = arg0[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    if (null != nextResult.id) {
      if (isNonGame.isNonGame(tmp2.id)) {
        let arr = nonGames.push(tmp2);
        let obj = { game: tmp2, outcome: { kind: "non_game" } };
        let arr2 = debugEntries.push(obj);
        continue;
      }
    }
    let obj2 = { isLauncher, windowHandle: isNonGame.resolveWindowHandle(tmp2.pid, tmp2.windowHandle) };
    let merged = Object.assign(nextResult);
    isLauncher = tmp2.isLauncher;
    if (!isLauncher) {
      let executablesWithLaunchers = isNonGame.executablesWithLaunchers;
      isLauncher = executablesWithLaunchers.has(tmp2.exeName);
    }
    let tmp10 = obj2;
    let isLauncher2 = obj2.isLauncher;
    if (isLauncher2) {
      isLauncher2 = null != tmp10.id;
    }
    if (isLauncher2) {
      launchers[tmp10.id] = tmp10;
    }
    let tmp15 = findMatchingObservedApplication(tmp10, isNonGame.observedApplicationIndex);
    let tmp16 = tmp15;
    if (null == tmp15) {
      if (isNonGame.shouldBlock(tmp10)) {
        let blockReason = isNonGame.getBlockReason(tmp10);
        let tmp27 = blockReason;
        let obj3 = { game: tmp10, outcome: obj5 };
        let matchedExe;
        let push2 = debugEntries.push;
        if (blockReason != null) {
          matchedExe = blockReason.matchedExe;
        }
        if (matchedExe == null) {
          matchedExe = null;
        }
        obj5 = { kind: "blocked", matchedExe, matchedPattern };
        matchedPattern = undefined;
        if (tmp27 != null) {
          matchedPattern = tmp27.matchedPattern;
        }
        if (matchedPattern == null) {
          matchedPattern = null;
        }
        let push2Result = push2(obj3);
      } else {
        let arr3 = games.push(tmp10);
        let obj6 = { game: tmp10, outcome: { kind: "passed" } };
        let arr4 = debugEntries.push(obj6);
      }
    } else {
      let arr10 = observedApps.push(tmp10);
      let obj7 = { game: tmp10, outcome: obj8 };
      obj8 = { kind: "observed_app", appName: null, streamerTool };
      ({ name: obj4.appName, streamerTool } = tmp16);
      let push = debugEntries.push;
      if (streamerTool == null) {
        streamerTool = false;
      }
      let arr11 = push(obj7);
    }
  }
  return { games, nonGames, observedApps, launchers, debugEntries };
}
