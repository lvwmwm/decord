// Module ID: 13606
// Function ID: 13607
// Name: usePowerupGroupConfig
// Dependencies: [19, 4972, 504, 8637, 1112, 2899, 13607, 13608, 1256, 2]
// Exports: default

// Module 13606 (usePowerupGroupConfig)
import intl4 from "intl" /* 1112 */;
import GlobalUtils from "GlobalUtils" /* 1256 */;
import _modDef2899 from "module_2899" /* 2899 */;
import GuildTagUtils from "GuildTagUtils" /* 8637 */;
import _modDef13607 from "module_13607" /* 13607 */;
import _modDef13608 from "module_13608" /* 13608 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 4972 */;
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
      const obj2 = { title: intl.string(_modDef2899.KC9HRW), description: intl2.string(_modDef2899.GJiSmP), image: obj3, disabledReason: stringResult, badge: "JSON", forceStaticImages: "no-hide-descendants" };
      intl = intl4.intl;
      intl2 = intl4.intl;
      stringResult = undefined;
      obj3 = { staticUrl: _modDef13607, animatedUrl: _modDef13608 };
      const tmp7 = importDefault;
      if (!stateFromStores) {
        const intl3 = intl4.intl;
        stringResult = intl3.string(tmp7(2899).lvk1Gc);
      }
      return obj2;
    } else {
      const obj = GlobalUtils;
      obj.assertNever(tmp.group);
    }
  }, items1);
};
