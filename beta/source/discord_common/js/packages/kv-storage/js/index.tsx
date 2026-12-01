// Module ID: 4923
// Function ID: 4924
// Dependencies: [4924, 2, 4926, 4930, 4933, 4934, 4935, 4936, 4937, 4938, 4927, 4929]

// Module 4923
import Dao from "Dao" /* 4926 */;
import Table from "Table" /* 4927 */;
import TableId from "TableId" /* 4929 */;
import Database from "Database" /* 4930 */;
import EntityDao from "EntityDao" /* 4933 */;
import GuildDao from "GuildDao" /* 4934 */;
import GuildEntityDao from "GuildEntityDao" /* 4935 */;
import Kv from "Kv" /* 4936 */;
import MessageDao from "MessageDao" /* 4937 */;
import api_Stats from "api/Stats" /* 4938 */;
import "module_4924";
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
