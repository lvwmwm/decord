// Module ID: 5171
// Function ID: 5172
// Name: PseudoGuildLookup
// Dependencies: [2]
// Exports: getGuildDisplayName, getPseudoGuild, getPseudoGuildAvailabilityStores, getPseudoGuildStores, getPseudoGuilds, getReservedPseudoGuild, isPseudoGuildViewId, setPseudoGuildLoader

// Module 5171 (PseudoGuildLookup)
import size from "module_2" /* 2 */;

let map;
function loadPseudoGuilds(c1) {
  let items1;
  const tmp = c1();
  map = new Map();
  const iter = tmp[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let items = [nextResult.identity.id];
    let tmp3 = nextResult;
    let arraySpreadResult = HermesBuiltin.arraySpread(items, nextResult.identity.aliases, 1);
    for (const item10029 of items) {
      let tmp8 = item10029;
      if (map.has(item10029)) {
        let _Error = Error;
        let _HermesInternal = HermesInternal;
        let str = " is registered by more than one view.";
        let str2 = "Pseudo-guild ID ";
        let self = this;
        let self2 = this;
        let error = new Error("Pseudo-guild ID " + tmp8 + " is registered by more than one view.");
        throw error;
      } else {
        let result = map.set(tmp8, tmp3);
        continue;
      }
    }
    continue;
  }
  const obj = { list: Object.freeze(items1), byId: map };
  items1 = [...tmp];
  return obj;
}
let obj = { list: Object.freeze([]), byId: map };
map = new Map();
let closure_0 = freeze(obj);
let c1 = null;
let closure_2 = null;
let result = size.fileFinishedImporting("modules/pseudo_guilds/PseudoGuildLookup.tsx");

export function setPseudoGuildLoader(getPseudoGuildRegistry) {
  c1 = getPseudoGuildRegistry;
  closure_2 = null;
}
export function getReservedPseudoGuild(guildId) {
  if (null != guildId) {
    let tmp4;
    if (null != closure_2) {
      tmp4 = closure_2;
    } else if (null == c1) {
      tmp4 = closure_0;
    } else {
      tmp4 = loadPseudoGuilds(c1);
      closure_2 = tmp4;
    }
    const byId = tmp4.byId;
    return byId.get(guildId);
  }
}
export function getPseudoGuild(guildId) {
  let value;
  if (null != guildId) {
    let tmp5;
    if (null != closure_2) {
      tmp5 = closure_2;
    } else if (null == c1) {
      tmp5 = closure_0;
    } else {
      tmp5 = loadPseudoGuilds(c1);
      closure_2 = tmp5;
    }
    const byId = tmp5.byId;
    value = byId.get(guildId);
  }
  if (null != value) {
    const availability = value.availability;
    if (availability.isAvailable()) {
      return value;
    }
  }
}
export function isPseudoGuildViewId(id) {
  let value;
  if (null != id) {
    let tmp5;
    if (null != closure_2) {
      tmp5 = closure_2;
    } else if (null == c1) {
      tmp5 = closure_0;
    } else {
      tmp5 = loadPseudoGuilds(c1);
      closure_2 = tmp5;
    }
    const byId = tmp5.byId;
    value = byId.get(id);
  }
  return null != value;
}
export function getPseudoGuilds() {
  let tmp3;
  if (null != closure_2) {
    tmp3 = closure_2;
  } else if (null == c1) {
    tmp3 = closure_0;
  } else {
    tmp3 = loadPseudoGuilds(c1);
    closure_2 = tmp3;
  }
  return tmp3.list;
}
export function getPseudoGuildStores() {
  let tmp3;
  const _Array = Array;
  const _Set = Set;
  if (null != closure_2) {
    tmp3 = closure_2;
  } else if (null == c1) {
    tmp3 = closure_0;
  } else {
    tmp3 = loadPseudoGuilds(c1);
    closure_2 = tmp3;
  }
  const list = tmp3.list;
  const _Set1 = new _Set(list.flatMap((availability) => {
    const items = [...availability.availability.stores];
    return items;
  }));
  return from(_Set1);
}
export function getPseudoGuildAvailabilityStores() {
  let tmp3;
  const _Array = Array;
  const _Set = Set;
  if (null != closure_2) {
    tmp3 = closure_2;
  } else if (null == c1) {
    tmp3 = closure_0;
  } else {
    tmp3 = loadPseudoGuilds(c1);
    closure_2 = tmp3;
  }
  const list = tmp3.list;
  const _Set1 = new _Set(list.flatMap((availability) => availability.availability.stores));
  return from(_Set1);
}
export function getGuildDisplayName(guild) {
  if (null != guild) {
    const id = guild.id;
    let value;
    if (null != id) {
      let tmp5;
      if (null != closure_2) {
        tmp5 = closure_2;
      } else {
        let tmp3 = c1;
        if (null == c1) {
          tmp5 = closure_0;
        } else {
          let tmp4 = c1;
          let num = 0;
          tmp5 = loadPseudoGuilds(c1);
          closure_2 = tmp5;
        }
      }
      const byId = tmp5.byId;
      value = byId.get(id);
    }
    let tmp6;
    if (null != value) {
      const availability = value.availability;
      if (availability.isAvailable()) {
        tmp6 = value;
      }
    }
    let displayName;
    if (tmp6 != null) {
      const identity = tmp6.identity;
      displayName = identity.getDisplayName();
    }
    if (displayName == null) {
      displayName = guild.name;
    }
    return displayName;
  }
}
