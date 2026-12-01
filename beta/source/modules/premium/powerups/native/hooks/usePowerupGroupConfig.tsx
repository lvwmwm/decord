// Module ID: 13549
// Function ID: 13550
// Name: usePowerupGroupConfig
// Dependencies: [19, 4915, 504, 8580, 1112, 2880, 13550, 13551, 1256, 2]
// Exports: default

// Module 13549 (usePowerupGroupConfig)
import intl4 from "intl" /* 1112 */;
import GlobalUtils from "GlobalUtils" /* 1256 */;
import _modDef2880 from "module_2880" /* 2880 */;
import GuildTagUtils from "GuildTagUtils" /* 8580 */;
import _modDef13550 from "module_13550" /* 13550 */;
import _modDef13551 from "module_13551" /* 13551 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 4915 */;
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
      const obj2 = { title: intl.string(_modDef2880.KC9HRW), description: intl2.string(_modDef2880.GJiSmP), image: obj3, disabledReason: stringResult, badge: "JSON", forceStaticImages: "no-hide-descendants" };
      intl = intl4.intl;
      intl2 = intl4.intl;
      stringResult = undefined;
      obj3 = { staticUrl: _modDef13550, animatedUrl: _modDef13551 };
      const tmp7 = importDefault;
      if (!stateFromStores) {
        const intl3 = intl4.intl;
        stringResult = intl3.string(tmp7(2880).lvk1Gc);
      }
      return obj2;
    } else {
      const obj = GlobalUtils;
      obj.assertNever(tmp.group);
    }
  }, items1);
};
