// Module ID: 5080
// Function ID: 5081
// Name: api/Stats
// Dependencies: [5073, 2]

// Module 5080 (api/Stats)
import Host2 from "Host" /* 5073 */;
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
