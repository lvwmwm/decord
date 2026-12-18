// Module ID: 13752
// Function ID: 13753
// Name: usePowerupGroupConfig
// Dependencies: [19, 5191, 504, 8822, 1114, 2932, 13753, 13754, 1258, 2]
// Exports: default

// Module 13752 (usePowerupGroupConfig)
import intl4 from "intl" /* 1114 */;
import GlobalUtils from "GlobalUtils" /* 1258 */;
import _modDef2932 from "module_2932" /* 2932 */;
import GuildTagUtils from "GuildTagUtils" /* 8822 */;
import _modDef13753 from "module_13753" /* 13753 */;
import _modDef13754 from "module_13754" /* 13754 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5191 */;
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
      const obj2 = { title: intl.string(_modDef2932.KC9HRW), description: intl2.string(_modDef2932.GJiSmP), image: obj3, disabledReason: stringResult, badge: "JSON", forceStaticImages: "JSON" };
      intl = intl4.intl;
      intl2 = intl4.intl;
      stringResult = undefined;
      obj3 = { staticUrl: _modDef13753, animatedUrl: _modDef13754 };
      const tmp7 = importDefault;
      if (!stateFromStores) {
        const intl3 = intl4.intl;
        stringResult = intl3.string(tmp7(2932).lvk1Gc);
      }
      return obj2;
    } else {
      const obj = GlobalUtils;
      obj.assertNever(tmp.group);
    }
  }, items1);
};
