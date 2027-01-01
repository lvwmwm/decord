// Module ID: 11550
// Function ID: 11551
// Name: useOrderedConjureTargetGuilds
// Dependencies: [19, 11551, 2]
// Exports: default

// Module 11550 (useOrderedConjureTargetGuilds)
import useConjureProjectGroupsDefault from "useConjureProjectGroups" /* 11551 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let map;

const result = size.fileFinishedImporting("modules/conjure/home/useOrderedConjureTargetGuilds.tsx");

export default function useOrderedConjureTargetGuilds(arg0) {
  let closure_0 = arg0;
  const servers = useConjureProjectGroupsDefault("").servers;
  let items = [arg0, servers];
  return react.useMemo(function() {
    if (length.length > 1) {
      let num = 0;
      const arr = servers;
      if (0 !== servers.length) {
        const _Map = Map;
        const self = this;
        const self2 = this;
        map = new Map();
        const item = arr.forEach((guildId, index) => map.set(guildId.guildId, index));
        const items = [];
        let num2 = 0;
        HermesBuiltin.arraySpread(items, length, 0);
        return items.sort((id, id2) => {
          let num;
          const value = map.get(id.id);
          const value2 = map.get(id2.id);
          if (null != value) {
            if (null != value2) {
              num = value - value2;
            }
            return num;
          }
          num = -1;
          if (null == value) {
            let num2 = 0;
            if (null != value2) {
              num2 = 1;
            }
            num = num2;
          }
        });
      }
    }
    return length;
  }, items);
};
