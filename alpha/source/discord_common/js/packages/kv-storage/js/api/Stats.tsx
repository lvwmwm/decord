// Module ID: 5048
// Function ID: 5049
// Name: api/Stats
// Dependencies: [5041, 2]

// Module 5048 (api/Stats)
import Host2 from "Host" /* 5041 */;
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
