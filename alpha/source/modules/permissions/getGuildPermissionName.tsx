// Module ID: 19293
// Function ID: 19294
// Name: getGuildPermissionName
// Dependencies: [7777, 2]
// Exports: default

// Module 19293 (getGuildPermissionName)
import permissions from "permissions" /* 7777 */;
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
