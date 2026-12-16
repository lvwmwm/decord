// Module ID: 17512
// Function ID: 17513
// Name: getGuildRoleSubscriptionPreviewTime
// Dependencies: [5135, 2]
// Exports: default

// Module 17512 (getGuildRoleSubscriptionPreviewTime)
import DateUtils from "DateUtils" /* 5135 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/getGuildRoleSubscriptionPreviewTime.tsx");

export default function getGuildRoleSubscriptionPreviewTime() {
  const date = new Date();
  date.setHours(16, 20, 0, 0);
  const obj2 = DateUtils;
  return obj2.dateFormat(date, "LT");
};
