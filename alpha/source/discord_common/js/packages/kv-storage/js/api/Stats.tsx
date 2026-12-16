// Module ID: 5205
// Function ID: 5206
// Name: api/Stats
// Dependencies: [5198, 2]

// Module 5205 (api/Stats)
import Host2 from "Host" /* 5198 */;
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
