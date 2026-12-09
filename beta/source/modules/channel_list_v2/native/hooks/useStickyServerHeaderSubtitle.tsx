// Module ID: 18286
// Function ID: 18287
// Name: useStickyServerHeaderSubtitle
// Dependencies: [5570, 1071, 504, 2]
// Exports: default

// Module 18286 (useStickyServerHeaderSubtitle)
import Constants from "Constants" /* 1071 */;
import GuildMemberCountStore from "GuildMemberCountStore" /* 5570 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, features;

const GuildFeatures = Constants.GuildFeatures;
const result = size.fileFinishedImporting("modules/channel_list_v2/native/hooks/useStickyServerHeaderSubtitle.tsx");

export default function useStickyServerHeaderSubtitle(arg0) {
  _require = arg0;
  const items = [GuildMemberCountStore];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => {
    features = features.features;
    let memberCount;
    const tmp = features;
    if (features.has(GuildFeatures.COMMUNITY)) {
      memberCount = GuildMemberCountStore.getMemberCount(tmp.id);
    }
    return memberCount;
  });
};
