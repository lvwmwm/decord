// Module ID: 19785
// Function ID: 19786
// Name: getCannotSwapApplicationText
// Dependencies: [2193, 5150, 5157, 1113, 7827, 2]
// Exports: default

// Module 19785 (getCannotSwapApplicationText)
import LocaleStore from "LocaleStore" /* 2193 */;
import PermissionStore from "PermissionStore" /* 5150 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/app_channels/getCannotSwapApplicationText.tsx");

export default function getCannotSwapApplicationText(arg0) {
  let closure_0;
  _require = arg0;
  const prop = require("AppChannelPermissions").SWAP_APP_CHANNEL_APPLICATION_PERMISSION_LIST;
  const found = prop.filter((item) => !PermissionStore.can(item, closure_0));
  if (0 !== found.length) {
    const _Intl = Intl;
    const self = this;
    const self2 = this;
    const listFormat = new Intl.ListFormat(LocaleStore.locale);
    const intl = tmp(1113).intl;
    const formatToPlainString = intl.formatToPlainString;
    const obj = { permissions: listFormat.format(found.map(require("permissions").getPermissionName)), count: found.length };
    const na1rJc = tmp(1113).t.na1rJc;
    return formatToPlainString(na1rJc, obj);
  }
};
