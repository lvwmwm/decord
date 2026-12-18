// Module ID: 15504
// Function ID: 15505
// Name: SteamContactSyncConnection
// Dependencies: [5, 32, 502, 1071, 510, 2]
// Exports: getLinkedSteamContactSyncConnectionIds, getSteamContactSyncLinkEpoch, hasAppliedSteamContactSyncSettings, hasConfirmedSteamContactSyncConnection, hasDisconnectedSteamContactSyncConnection, hasLinkedSteamContactSyncConnection, registerSteamContactSyncConnection, setSteamContactSyncConnectionLinked, setSteamContactSyncSettingsApplied, takeSteamContactSyncConnection

// Module 15504 (SteamContactSyncConnection)
import Storage7 from "Storage" /* 510 */;
import Constants from "Constants" /* 1071 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, set;

const f111154 = (userId) => {
  let tmp = null != userId && typeof userId.userId === "string" && userId.userId.length > 0 && typeof userId.issuedAt === "number";
  if (tmp) {
    const issuedAt = userId.issuedAt;
    const _Date = Date;
    const timestamp = Date.now();
    tmp = issuedAt <= timestamp + 300000 && issuedAt > timestamp - 1800000;
    const tmp4 = issuedAt <= timestamp + 300000 && issuedAt > timestamp - 1800000;
  }
  return tmp;
};
function isCurrent(arg0) {
  const timestamp = Date.now();
  return arg0 <= timestamp + 300000 && arg0 > timestamp - 1800000;
}
function readIssuedConnections() {
  let found;
  const Storage = Storage7.Storage;
  value = Storage.get(steamContactSyncConnections);
  if (Array.isArray(value)) {
    found = value.filter((state) => {
      let tmp = null != state && typeof state.state === "string" && state.state.length > 0 && typeof state.userId === "string" && state.userId.length > 0 && typeof state.issuedAt === "number";
      if (tmp) {
        const issuedAt = state.issuedAt;
        const _Date = Date;
        const timestamp = Date.now();
        tmp = issuedAt <= timestamp + 300000 && issuedAt > timestamp - 1800000;
        const tmp4 = issuedAt <= timestamp + 300000 && issuedAt > timestamp - 1800000;
      }
      return tmp;
    });
  } else {
    found = [];
  }
  let tmp = map;
  const tmp2 = map[Symbol.iterator]();
  while (tmp2 !== undefined) {
    let tmp4 = _slicedToArray;
    let tmp5 = _slicedToArray(tmp3, 2);
    let first = tmp5[0];
    if (!isCurrent(tmp5[1].issuedAt)) {
      let deleteResult = map.delete(first);
    }
    continue;
  }
  let tmp11 = null == value;
  if (!tmp11) {
    const _Array = Array;
    tmp11 = Array.isArray(value) && found.length === value.length;
    Array.isArray(value) && found.length === value.length;
  }
  if (!tmp11) {
    if (0 === found.length) {
      const Storage3 = Storage7.Storage;
      Storage3.remove(steamContactSyncConnections);
    } else {
      const Storage2 = Storage7.Storage;
      const result = Storage2.set(steamContactSyncConnections, found);
    }
  }
  return found;
}
let value = function _takeSteamContactSyncConnection() {
  let constants;
  const obj = _asyncToGenerator(async (arg0, arg1) => {
    let c6;
    let c7;
    let closure_5;
    let closure_1 = arg1;
    let onComplete = tmp2;
    let closure_0 = closure_1;
    if (closure_0 !== constants.STEAM) {
      return null;
    }
    const Storage = require("Storage").Storage;
    await Storage.getAfterRefresh(steamContactSyncConnections);
    closure_1 = closure_133_11();
    value = closure_133_8.get(closure_0);
    let closure_2 = value;
    if (value == null) {
      closure_2 = closure_1.find((state) => state.state === closure_1_0);
    }
    if (null == closure_2) {
      return null;
    }
    const _null = closure_133_8.get(closure_0);
    let tmp13 = null;
    if (closure_2.userId === closure_133_4.getId()) {
      onComplete = undefined;
      if (_null != null) {
        onComplete = _null.onComplete;
      }
      let c3 = onComplete;
      if (onComplete == null) {
        c3 = null;
      }
      tmp13 = c3;
    }
    onComplete = tmp13;
    if (null != _null) {
      _null.onComplete = null;
    }
    value = { userId: closure_2.userId, onComplete };
    return value;
  });
  return obj(...arguments);
};
const PlatformTypes = Constants.PlatformTypes;
const steamContactSyncConnections = "steamContactSyncConnections";
const steamContactSyncDisconnectedConnections = "steamContactSyncDisconnectedConnections";
const map = new Map();
let closure_9 = 0;
let result = size.fileFinishedImporting("modules/nuf/native/SteamContactSyncConnection.tsx");

export function getLinkedSteamContactSyncConnectionIds(fnResult, result) {
  let closure_0 = result;
  const found = fnResult.filter((type) => type.type === PlatformTypes.STEAM && !type.revoked && !_require);
  set = new Set(found.map((id) => id.id));
  return set;
}
export function hasConfirmedSteamContactSyncConnection(accounts, browserConnectionIds) {
  return accounts.some((type) => {
    const tmp = type.type === PlatformTypes.STEAM && !type.revoked && !browserConnectionIds.has(type.id);
    return tmp;
  });
}
export function setSteamContactSyncSettingsApplied(arg0, arg1) {
  let closure_0 = arg0;
  let closure_1 = arg1;
  if (null != arg1) {
    let tmp = require;
    const Storage = Storage7.Storage;
    set = Storage.set;
    const arr = readIssuedConnections();
    const result = set(steamContactSyncConnections, arr.map((userId) => {
      let tmp = userId;
      if (userId.userId === closure_0) {
        tmp = userId;
        if (userId.state === closure_1) {
          const obj = { settingsApplied: true };
          const merged = Object.assign(userId);
          tmp = obj;
        }
      }
      return tmp;
    }));
  }
}
export function hasAppliedSteamContactSyncSettings(state) {
  let closure_0 = state;
  const obj = readIssuedConnections();
  return obj.some((userId) => {
    const tmp = userId.userId === AuthenticationStore.getId() && userId.state === state && true === userId.settingsApplied;
    return tmp;
  });
}
export function registerSteamContactSyncConnection(state, onComplete) {
  _require = state;
  const id = AuthenticationStore.getId();
  if (null == id) {
    return () => {

    };
  } else {
    const obj = { state, userId: id, issuedAt: Date.now() };
    const _Date = Date;
    const obj2 = { onComplete };
    const arr = readIssuedConnections();
    const merged = Object.assign(obj);
    const result = map.set(state, obj2);
    const Storage = require("Storage").Storage;
    const items = [];
    items[HermesBuiltin.arraySpread(items, arr.filter((state) => state.state !== state), 0)] = obj;
    const result1 = Storage.set(steamContactSyncConnections, items);
    return () => {
      if (map.get(state) === obj2) {
        tmp.onComplete = null;
      }
    };
  }
}
export function takeSteamContactSyncConnection() {
  return obj(...arguments);
}
export function getSteamContactSyncLinkEpoch() {
  return closure_9;
}
export function hasDisconnectedSteamContactSyncConnection(userId) {
  let closure_0 = userId;
  let someResult = null != userId;
  if (someResult) {
    let found;
    const Storage = Storage7.Storage;
    value = Storage.get(steamContactSyncDisconnectedConnections);
    const _Array = Array;
    if (Array.isArray(value)) {
      found = value.filter(f111154);
    } else {
      found = [];
    }
    let tmp6 = null == value;
    if (!tmp6) {
      const _Array2 = Array;
      tmp6 = Array.isArray(value) && found.length === value.length;
      Array.isArray(value) && found.length === value.length;
    }
    if (!tmp6) {
      if (0 === found.length) {
        const Storage3 = tmp2(510).Storage;
        Storage3.remove(steamContactSyncDisconnectedConnections);
      } else {
        const Storage2 = tmp2(510).Storage;
        const result = Storage2.set(tmp4, found);
      }
    }
    someResult = found.some((userId) => userId.userId === closure_0);
  }
  return someResult;
}
export function setSteamContactSyncConnectionLinked(userId, arg1) {
  let found;
  let closure_0 = userId;
  let closure_1 = arg1;
  let tmp = require;
  const Storage = Storage7.Storage;
  value = Storage.get(steamContactSyncDisconnectedConnections);
  if (Array.isArray(value)) {
    found = value.filter(f111154);
  } else {
    found = [];
  }
  let tmp4 = null == value;
  if (!tmp4) {
    const _Array = Array;
    tmp4 = Array.isArray(value) && found.length === value.length;
    const tmp5 = Array.isArray(value) && found.length === value.length;
  }
  if (!tmp4) {
    if (0 === found.length) {
      const Storage3 = Storage7.Storage;
      Storage3.remove(steamContactSyncDisconnectedConnections);
    } else {
      const Storage2 = Storage7.Storage;
      const result = Storage2.set(tmp3, found);
    }
  }
  const found1 = found.filter((userId) => userId.userId !== closure_0);
  if (arg1) {
    closure_9 = closure_9 + 1;
  } else {
    let obj = { userId, issuedAt: Date.now() };
    let _Date = Date;
    const push = found1.push;
    push(obj);
  }
  if (0 === found1.length) {
    const Storage5 = Storage7.Storage;
    Storage5.remove(steamContactSyncDisconnectedConnections);
  } else {
    const Storage4 = Storage7.Storage;
    const result1 = Storage4.set(tmp3, found1);
  }
  const Storage6 = Storage7.Storage;
  set = Storage6.set;
  const arr4 = readIssuedConnections();
  const result2 = set(steamContactSyncConnections, arr4.map((userId) => {
    let tmp = userId;
    if (userId.userId === closure_0) {
      const obj = { linked };
      const merged = Object.assign(userId);
      tmp = obj;
    }
    return tmp;
  }));
}
export function hasLinkedSteamContactSyncConnection(userId) {
  let closure_0 = userId;
  let someResult = null != userId;
  if (someResult) {
    const obj = readIssuedConnections();
    someResult = obj.some((userId) => userId.userId === closure_0 && true === userId.linked);
  }
  return someResult;
}
