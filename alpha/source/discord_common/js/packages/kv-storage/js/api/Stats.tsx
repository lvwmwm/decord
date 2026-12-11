// Module ID: 5136
// Function ID: 5137
// Name: api/Stats
// Dependencies: [5129, 2]

// Module 5136 (api/Stats)
import Host2 from "Host" /* 5129 */;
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
