// Module ID: 13582
// Function ID: 13583
// Name: usePowerupGroupConfig
// Dependencies: [19, 5115, 504, 8722, 1113, 2913, 13583, 13584, 1257, 2]
// Exports: default

// Module 13582 (usePowerupGroupConfig)
import intl4 from "intl" /* 1113 */;
import GlobalUtils from "GlobalUtils" /* 1257 */;
import _modDef2913 from "module_2913" /* 2913 */;
import GuildTagUtils from "GuildTagUtils" /* 8722 */;
import _modDef13583 from "module_13583" /* 13583 */;
import _modDef13584 from "module_13584" /* 13584 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5115 */;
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
      const obj2 = { title: intl.string(_modDef2913.KC9HRW), description: intl2.string(_modDef2913.GJiSmP), image: obj3, disabledReason: stringResult, badge: "JSON", forceStaticImages: "no-hide-descendants" };
      intl = intl4.intl;
      intl2 = intl4.intl;
      stringResult = undefined;
      obj3 = { staticUrl: _modDef13583, animatedUrl: _modDef13584 };
      const tmp7 = importDefault;
      if (!stateFromStores) {
        const intl3 = intl4.intl;
        stringResult = intl3.string(tmp7(2913).lvk1Gc);
      }
      return obj2;
    } else {
      const obj = GlobalUtils;
      obj.assertNever(tmp.group);
    }
  }, items1);
};
