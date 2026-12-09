// Module ID: 19231
// Function ID: 19232
// Name: getGuildPermissionName
// Dependencies: [7801, 2]
// Exports: default

// Module 19231 (getGuildPermissionName)
import permissions from "permissions" /* 7801 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/permissions/getGuildPermissionName.tsx");

export default function getGuildPermissionName(item, arg1) {
  let title;
  if (arg1 != null) {
    const tmp2 = arg1[item.toString(item)];
    if (tmp2 != null) {
      title = tmp2.title;
    }
  }
  if (title == null) {
    const obj = permissions;
    title = obj.getPermissionName(item);
  }
  return title;
};
