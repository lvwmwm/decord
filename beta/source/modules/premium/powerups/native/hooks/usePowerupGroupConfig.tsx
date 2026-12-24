// Module ID: 13986
// Function ID: 13987
// Name: usePowerupGroupConfig
// Dependencies: [19, 5260, 504, 8901, 1114, 2965, 13987, 13988, 1258, 2]
// Exports: default

// Module 13986 (usePowerupGroupConfig)
import intl4 from "intl" /* 1114 */;
import GlobalUtils from "GlobalUtils" /* 1258 */;
import _modDef2965 from "module_2965" /* 2965 */;
import GuildTagUtils from "GuildTagUtils" /* 8901 */;
import _modDef13987 from "module_13987" /* 13987 */;
import _modDef13988 from "module_13988" /* 13988 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5260 */;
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
      const obj2 = { title: intl.string(_modDef2965.KC9HRW), description: intl2.string(_modDef2965.GJiSmP), image: obj3, disabledReason: stringResult, badge: "JSON", forceStaticImages: "JSON" };
      intl = intl4.intl;
      intl2 = intl4.intl;
      stringResult = undefined;
      obj3 = { staticUrl: _modDef13987, animatedUrl: _modDef13988 };
      const tmp7 = importDefault;
      if (!stateFromStores) {
        const intl3 = intl4.intl;
        stringResult = intl3.string(tmp7(2965).lvk1Gc);
      }
      return obj2;
    } else {
      const obj = GlobalUtils;
      obj.assertNever(tmp.group);
    }
  }, items1);
};
