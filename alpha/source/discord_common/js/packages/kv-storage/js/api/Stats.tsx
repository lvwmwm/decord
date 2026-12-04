// Module ID: 5112
// Function ID: 5113
// Name: api/Stats
// Dependencies: [5105, 2]

// Module 5112 (api/Stats)
import Host2 from "Host" /* 5105 */;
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
