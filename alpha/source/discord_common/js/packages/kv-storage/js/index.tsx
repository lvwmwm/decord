// Module ID: 5068
// Function ID: 5069
// Dependencies: [5069, 2, 5071, 5075, 5078, 5079, 5080, 5081, 5082, 5083, 5072, 5074]

// Module 5068
import Dao from "Dao" /* 5071 */;
import Table from "Table" /* 5072 */;
import TableId from "TableId" /* 5074 */;
import Database from "Database" /* 5075 */;
import EntityDao from "EntityDao" /* 5078 */;
import GuildDao from "GuildDao" /* 5079 */;
import GuildEntityDao from "GuildEntityDao" /* 5080 */;
import Kv from "Kv" /* 5081 */;
import MessageDao from "MessageDao" /* 5082 */;
import api_Stats from "api/Stats" /* 5083 */;
import "module_5069";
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
