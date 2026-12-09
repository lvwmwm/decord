// Module ID: 13466
// Function ID: 13467
// Name: usePowerupGroupConfig
// Dependencies: [19, 5057, 504, 8645, 1113, 2906, 13467, 13468, 1257, 2]
// Exports: default

// Module 13466 (usePowerupGroupConfig)
import intl4 from "intl" /* 1113 */;
import GlobalUtils from "GlobalUtils" /* 1257 */;
import _modDef2906 from "module_2906" /* 2906 */;
import GuildTagUtils from "GuildTagUtils" /* 8645 */;
import _modDef13467 from "module_13467" /* 13467 */;
import _modDef13468 from "module_13468" /* 13468 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5057 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/premium/powerups/native/hooks/usePowerupGroupConfig.tsx");

export default function usePowerupGroupConfig(arg0, arg1) {
  let closure_0;
  let stateFromStores;
  _require = arg0;
  const group = arg1;
  let obj = require("get initialized");
  const items = [GuildStore];
  stateFromStores = obj.useStateFromStores(items, () => {
    const guild = GuildStore.getGuild(closure_0);
    let guildSupportsTagsResult = null != guild;
    if (guildSupportsTagsResult) {
      const obj = GuildTagUtils;
      guildSupportsTagsResult = obj.guildSupportsTags(guild);
    }
    return guildSupportsTagsResult;
  });
  const items1 = [arg1, stateFromStores];
  return react.useMemo(() => {
    let intl;
    let intl2;
    let obj3;
    let stringResult;
    if ("guildTagsBadgePacks" === group.group) {
      const obj2 = { title: intl.string(_modDef2906.KC9HRW), description: intl2.string(_modDef2906.GJiSmP), image: obj3, disabledReason: stringResult, badge: "JSON", forceStaticImages: "JSON" };
      intl = intl4.intl;
      intl2 = intl4.intl;
      stringResult = undefined;
      obj3 = { staticUrl: _modDef13467, animatedUrl: _modDef13468 };
      const tmp7 = importDefault;
      if (!stateFromStores) {
        const intl3 = intl4.intl;
        stringResult = intl3.string(tmp7(2906).lvk1Gc);
      }
      return obj2;
    } else {
      const obj = GlobalUtils;
      obj.assertNever(tmp.group);
    }
  }, items1);
};
