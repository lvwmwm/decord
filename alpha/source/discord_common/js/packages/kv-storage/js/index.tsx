// Module ID: 5117
// Function ID: 5118
// Dependencies: [5118, 2, 5120, 5124, 5127, 5128, 5129, 5130, 5131, 5132, 5121, 5123]

// Module 5117
import Dao from "Dao" /* 5120 */;
import Table from "Table" /* 5121 */;
import TableId from "TableId" /* 5123 */;
import Database from "Database" /* 5124 */;
import EntityDao from "EntityDao" /* 5127 */;
import GuildDao from "GuildDao" /* 5128 */;
import GuildEntityDao from "GuildEntityDao" /* 5129 */;
import Kv from "Kv" /* 5130 */;
import MessageDao from "MessageDao" /* 5131 */;
import api_Stats from "api/Stats" /* 5132 */;
import "module_5118";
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
