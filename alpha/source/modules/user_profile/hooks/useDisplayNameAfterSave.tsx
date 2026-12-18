// Module ID: 16875
// Function ID: 16876
// Name: useDisplayNameAfterSave
// Dependencies: [19, 5240, 8817, 5527, 504, 2]
// Exports: useDisplayNameAfterSave

// Module 16875 (useDisplayNameAfterSave)
import UserUtilsDefault from "UserUtils" /* 5527 */;
import react from "react" /* 19 */;
import GuildMemberStore from "GuildMemberStore" /* 5240 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8817 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

const result = size.fileFinishedImporting("modules/user_profile/hooks/useDisplayNameAfterSave.tsx");

export function useDisplayNameAfterSave(user, guildId) {
  let pendingChanges;
  _require = user;
  importDefault = guildId;
  const items = [user];
  const memo = react.useMemo(() => {
    let tmp2 = null;
    const tmp = user;
    if (null != user) {
      const obj = { username: null, discriminator: null };
      ({ username: obj.username, discriminator: obj.discriminator } = tmp);
      tmp2 = obj;
    }
    return tmp2;
  }, items);
  let tmp2 = importDefault;
  let obj = UserUtilsDefault;
  let str = obj.useName(memo);
  if (str == null) {
    str = "";
  }
  const tmp2Result = UserUtilsDefault;
  let str2 = tmp2Result.useName(user);
  if (str2 == null) {
    str2 = "";
  }
  const items1 = [UserProfileSettingsStore];
  const obj3 = require("get initialized");
  let str3 = obj3.useStateFromStores(items1, () => pendingChanges.getPendingChanges().pendingGlobalName);
  const items2 = [UserProfileSettingsStore];
  const items3 = [guildId];
  const obj4 = require("get initialized");
  let str4 = obj4.useStateFromStores(items2, () => {
    let pendingNickname;
    if (null != guildId) {
      pendingNickname = UserProfileSettingsStore.getPendingChanges(tmp).pendingNickname;
    }
    return pendingNickname;
  }, items3);
  const items4 = [GuildMemberStore];
  const items5 = [guildId, user];
  const obj5 = require("get initialized");
  let str5 = obj5.useStateFromStores(items4, () => {
    let id;
    const getNick = GuildMemberStore.getNick;
    const tmp2 = guildId;
    if (user != null) {
      id = user.id;
    }
    return getNick(tmp2, id);
  }, items5);
  if (null == str3) {
    str3 = str2;
  }
  const tmp4 = null == str3 || "" === str3.trim();
  if (tmp4) {
    str3 = str;
  }
  let tmp5 = str3;
  if (null != guildId) {
    if (null != str4) {
      const tmp7 = null == str4 || "" === str4.trim();
      if (tmp7) {
        str4 = str3;
      }
      str5 = str4;
    } else if (null == str5) {
      str5 = str3;
    } else {
      null == str5 || "" === str5.trim();
    }
    tmp5 = str5;
  }
  return tmp5;
}
