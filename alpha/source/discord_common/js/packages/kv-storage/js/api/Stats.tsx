// Module ID: 5293
// Function ID: 5294
// Name: api/Stats
// Dependencies: [5286, 2]

// Module 5293 (api/Stats)
import Host2 from "Host" /* 5286 */;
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
