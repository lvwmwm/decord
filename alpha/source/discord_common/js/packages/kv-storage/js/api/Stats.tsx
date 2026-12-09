// Module ID: 5098
// Function ID: 5099
// Name: api/Stats
// Dependencies: [5091, 2]

// Module 5098 (api/Stats)
import Host2 from "Host" /* 5091 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/kv-storage/js/api/Stats.tsx");
class Stats {
  static malformedValueCount() {
    const Host = Host2.Host;
    return Host.malformedValueCount();
  }
  static malformedEntryCount() {
    const Host = Host2.Host;
    return Host.malformedEntryCount();
  }
}

export { Stats };
