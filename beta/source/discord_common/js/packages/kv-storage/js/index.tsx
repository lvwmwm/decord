// Module ID: 5065
// Function ID: 5066
// Dependencies: [5066, 2, 5068, 5072, 5075, 5076, 5077, 5078, 5079, 5080, 5069, 5071]

// Module 5065
import Dao from "Dao" /* 5068 */;
import Table from "Table" /* 5069 */;
import TableId from "TableId" /* 5071 */;
import Database from "Database" /* 5072 */;
import EntityDao from "EntityDao" /* 5075 */;
import GuildDao from "GuildDao" /* 5076 */;
import GuildEntityDao from "GuildEntityDao" /* 5077 */;
import Kv from "Kv" /* 5078 */;
import MessageDao from "MessageDao" /* 5079 */;
import api_Stats from "api/Stats" /* 5080 */;
import "module_5066";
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
