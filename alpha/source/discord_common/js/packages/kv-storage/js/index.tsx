// Module ID: 5195
// Function ID: 5196
// Dependencies: [5196, 2, 5198, 5202, 5205, 5206, 5207, 5208, 5209, 5210, 5199, 5201]

// Module 5195
import Dao from "Dao" /* 5198 */;
import Table from "Table" /* 5199 */;
import TableId from "TableId" /* 5201 */;
import Database from "Database" /* 5202 */;
import EntityDao from "EntityDao" /* 5205 */;
import GuildDao from "GuildDao" /* 5206 */;
import GuildEntityDao from "GuildEntityDao" /* 5207 */;
import Kv from "Kv" /* 5208 */;
import MessageDao from "MessageDao" /* 5209 */;
import api_Stats from "api/Stats" /* 5210 */;
import "module_5196";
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
