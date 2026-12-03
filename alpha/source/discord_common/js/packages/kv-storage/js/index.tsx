// Module ID: 5033
// Function ID: 5034
// Dependencies: [5034, 2, 5036, 5040, 5043, 5044, 5045, 5046, 5047, 5048, 5037, 5039]

// Module 5033
import Dao from "Dao" /* 5036 */;
import Table from "Table" /* 5037 */;
import TableId from "TableId" /* 5039 */;
import Database from "Database" /* 5040 */;
import EntityDao from "EntityDao" /* 5043 */;
import GuildDao from "GuildDao" /* 5044 */;
import GuildEntityDao from "GuildEntityDao" /* 5045 */;
import Kv from "Kv" /* 5046 */;
import MessageDao from "MessageDao" /* 5047 */;
import api_Stats from "api/Stats" /* 5048 */;
import "module_5034";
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
