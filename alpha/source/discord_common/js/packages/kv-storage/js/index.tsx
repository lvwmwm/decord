// Module ID: 5179
// Function ID: 5180
// Dependencies: [5180, 2, 5182, 5186, 5189, 5190, 5191, 5192, 5193, 5194, 5183, 5185]

// Module 5179
import Dao from "Dao" /* 5182 */;
import Table from "Table" /* 5183 */;
import TableId from "TableId" /* 5185 */;
import Database from "Database" /* 5186 */;
import EntityDao from "EntityDao" /* 5189 */;
import GuildDao from "GuildDao" /* 5190 */;
import GuildEntityDao from "GuildEntityDao" /* 5191 */;
import Kv from "Kv" /* 5192 */;
import MessageDao from "MessageDao" /* 5193 */;
import api_Stats from "api/Stats" /* 5194 */;
import "module_5180";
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
