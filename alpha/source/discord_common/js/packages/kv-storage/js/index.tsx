// Module ID: 5190
// Function ID: 5191
// Dependencies: [5191, 2, 5193, 5197, 5200, 5201, 5202, 5203, 5204, 5205, 5194, 5196]

// Module 5190
import Dao from "Dao" /* 5193 */;
import Table from "Table" /* 5194 */;
import TableId from "TableId" /* 5196 */;
import Database from "Database" /* 5197 */;
import EntityDao from "EntityDao" /* 5200 */;
import GuildDao from "GuildDao" /* 5201 */;
import GuildEntityDao from "GuildEntityDao" /* 5202 */;
import Kv from "Kv" /* 5203 */;
import MessageDao from "MessageDao" /* 5204 */;
import api_Stats from "api/Stats" /* 5205 */;
import "module_5191";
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
