// Module ID: 19722
// Function ID: 19723
// Name: useConjureIncompleteAppNotice
// Dependencies: [32, 19, 5262, 11344, 11090, 504, 1114, 4499, 2]
// Exports: default

// Module 19722 (useConjureIncompleteAppNotice)
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5262 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conjure/publish/useConjureIncompleteAppNotice.tsx");

export default function useConjureIncompleteAppNotice(projectId1) {
  let closure_2;
  let first;
  let guildId;
  let obj3;
  _require = projectId1;
  const tmp = _require;
  let tmp2 = dependencyMap;
  const obj = require("conjureMoveSettling");
  const conjureMoveSettlingState = obj.useConjureMoveSettlingState(projectId1);
  const tmp5 = guildId(11090)(projectId1);
  guildId = undefined;
  if (tmp5 != null) {
    guildId = tmp5.guildId;
  }
  if (guildId == null) {
    guildId = null;
  }
  const items = [GuildStore];
  const tmpResult = tmp(504);
  const stateFromStores = tmpResult.useStateFromStores(items, () => {
    let tmp2 = null;
    if (null != guildId) {
      const guild = GuildStore.getGuild(tmp);
      let name;
      if (guild != null) {
        name = guild.name;
      }
      if (name == null) {
        name = null;
      }
      tmp2 = name;
    }
    return tmp2;
  });
  [first, dependencyMap] = react.useState(null);
  let missingSurface;
  if (tmp5 != null) {
    missingSurface = tmp5.missingSurface;
  }
  if (missingSurface == null) {
    missingSurface = null;
  }
  let tmp11 = null;
  if (null != missingSurface) {
    tmp11 = null;
    if (first !== projectId1) {
      tmp11 = null;
      if ("settling" !== conjureMoveSettlingState) {
        if ("settled" !== conjureMoveSettlingState) {
          let Lm7IRC;
          const intl = tmp(1114).intl;
          const format = intl.format;
          if ("channel" === missingSurface) {
            Lm7IRC = tmp4(4499)["1cm4fj"];
          } else {
            Lm7IRC = tmp4(4499).Lm7IRC;
          }
          let str2 = stateFromStores;
          if (stateFromStores == null) {
            str2 = "";
          }
          const obj2 = {
            message: format(Lm7IRC, obj3),
            onDismiss() {
                      return closure_2(projectId1);
                    }
          };
          tmp11 = obj2;
          obj3 = { server: str2 };
        } else {
          let adds;
          if (tmp5 != null) {
            adds = tmp5.adds;
          }
          tmp11 = null;
        }
      }
    }
  }
  return tmp11;
};
