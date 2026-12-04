// Module ID: 18311
// Function ID: 18312
// Name: DiscoverJoiningState
// Dependencies: [19, 2]
// Exports: isDiscoverGuildJoining, setDiscoverGuildJoining, useDiscoverGuildJoining

// Module 18311 (DiscoverJoiningState)
import react_mod from "react" /* 19 */;
import size from "module_2" /* 2 */;

let react = react_mod;
let set = new Set();
const map = new Map();
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/DiscoverJoiningState.tsx");

export function isDiscoverGuildJoining(arg0) {
  return set.has(arg0);
}
export function setDiscoverGuildJoining(arg0, arg1) {
  const tmp = arg1;
  if (tmp) {
    set.add(arg0);
  } else {
    set.delete(arg0);
  }
  const value = map.get(arg0);
  if (value != null) {
    const item = value.forEach((fn) => fn());
  }
}
export function useDiscoverGuildJoining(guildId) {
  react = guildId;
  const items = [guildId];
  const items1 = [guildId];
  const callback = react.useCallback(function(arg0) {
    let closure_0 = arg0;
    set = map.get(closure_0);
    const obj = map;
    const tmp = closure_0;
    if (set == null) {
      const _Set = Set;
      const self = this;
      const self2 = this;
      set = new Set();
    }
    const result = obj.set(tmp, set);
    set.add(arg0);
    return () => {
      set.delete(closure_0);
      if (0 === set.size) {
        map.delete(closure_0);
      }
    };
  }, items);
  const callback1 = react.useCallback(() => set.has(guildId), items1);
  return react.useSyncExternalStore(callback, callback1, callback1);
}
