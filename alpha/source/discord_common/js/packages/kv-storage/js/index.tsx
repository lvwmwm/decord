// Module ID: 5121
// Function ID: 5122
// Dependencies: [5122, 2, 5124, 5128, 5131, 5132, 5133, 5134, 5135, 5136, 5125, 5127]

// Module 5121
import Dao from "Dao" /* 5124 */;
import Table from "Table" /* 5125 */;
import TableId from "TableId" /* 5127 */;
import Database from "Database" /* 5128 */;
import EntityDao from "EntityDao" /* 5131 */;
import GuildDao from "GuildDao" /* 5132 */;
import GuildEntityDao from "GuildEntityDao" /* 5133 */;
import Kv from "Kv" /* 5134 */;
import MessageDao from "MessageDao" /* 5135 */;
import api_Stats from "api/Stats" /* 5136 */;
import "module_5122";
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/kv-storage/js/index.tsx");
for (const key10020 in Dao) {
  exports[key10020] = Dao[key10020];
  continue;
}
for (const key10024 in Database) {
  exports[key10024] = Database[key10024];
  continue;
}
for (const key10028 in EntityDao) {
  exports[key10028] = EntityDao[key10028];
  continue;
}
for (const key10032 in GuildDao) {
  exports[key10032] = GuildDao[key10032];
  continue;
}
for (const key10036 in GuildEntityDao) {
  exports[key10036] = GuildEntityDao[key10036];
  continue;
}
for (const key10040 in Kv) {
  exports[key10040] = Kv[key10040];
  continue;
}
for (const key10044 in MessageDao) {
  exports[key10044] = MessageDao[key10044];
  continue;
}
for (const key10048 in api_Stats) {
  exports[key10048] = api_Stats[key10048];
  continue;
}
for (const key10052 in Table) {
  exports[key10052] = Table[key10052];
  continue;
}
for (const key10056 in TableId) {
  exports[key10056] = TableId[key10056];
  continue;
}
