// Module ID: 14325
// Function ID: 14326
// Name: useIsGuildOwner
// Dependencies: [5268, 1392, 504, 38, 2]
// Exports: default

// Module 14325 (useIsGuildOwner)
import _modDef38 from "module_38" /* 38 */;
import GuildRecord from "GuildRecord" /* 5268 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const isGuildOwner = GuildRecord.isGuildOwner;
const result = size.fileFinishedImporting("modules/guild/useIsGuildOwner.tsx");

export default function useIsGuildOwner(arg0) {
  let closure_0;
  _require = arg0;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let flag = obj.requireUser;
  if (flag === undefined) {
    flag = false;
  }
  const items = [UserStore];
  const items1 = [arg0, flag];
  const obj2 = require("get initialized");
  return obj2.useStateFromStores(items, () => {
    const currentUser = UserStore.getCurrentUser();
    let tmp3 = !flag;
    const tmp2 = _modDef38;
    if (flag) {
      tmp3 = null != currentUser;
    }
    tmp2(tmp3, "useIsGuildOwner: user cannot be undefined");
    let tmp7 = null != closure_0;
    const tmp6 = closure_0;
    if (tmp7) {
      tmp7 = null != currentUser;
    }
    if (tmp7) {
      tmp7 = isGuildOwner(tmp6, currentUser);
    }
    return tmp7;
  }, items1);
};
