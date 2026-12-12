// Module ID: 13602
// Function ID: 13603
// Name: useGameServerPowerupStatus
// Dependencies: [19, 8521, 504, 13586, 1113, 2913, 2]
// Exports: default

// Module 13602 (useGameServerPowerupStatus)
import intl2 from "intl" /* 1113 */;
import _modDef2913 from "module_2913" /* 2913 */;
import react from "react" /* 19 */;
import GameServerStore from "GameServerStore" /* 8521 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

const result = size.fileFinishedImporting("modules/game_server/hooks/useGameServerPowerupStatus.tsx");

export default function useGameServerPowerupStatus(arg0) {
  let closure_0;
  let length;
  _require = arg0;
  let obj = require("get initialized");
  const items = [GameServerStore];
  const items1 = [arg0];
  const stateFromStores = obj.useStateFromStores(items, () => {
    const stateForGuild = GameServerStore.getStateForGuild(closure_0);
    let entitlements;
    if (stateForGuild != null) {
      entitlements = stateForGuild.entitlements;
    }
    return entitlements;
  }, items1);
  const tmp2 = stateFromStores(13586)(arg0);
  dependencyMap = tmp2;
  const items2 = [tmp2, stateFromStores];
  return react.useMemo(() => {
    let intl;
    let obj = stateFromStores;
    const _Object = Object;
    if (stateFromStores == null) {
      obj = {};
    }
    if (0 !== values(obj).length) {
      let obj3;
      if (length.length > 0) {
        obj3 = { type: "expiring", expiringAt: tmp[0].ends_at };
        const obj2 = { type: "expiring", expiringAt: tmp[0].ends_at };
      } else {
        obj3 = { type: "active", statusText: intl.string(_modDef2913.FFLkmx) };
        intl = intl2.intl;
      }
      return obj3;
    }
  }, items2);
};
