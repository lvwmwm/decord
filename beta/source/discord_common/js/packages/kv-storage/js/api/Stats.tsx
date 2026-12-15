// Module ID: 5138
// Function ID: 5139
// Name: api/Stats
// Dependencies: [5131, 2]

// Module 5138 (api/Stats)
import Host2 from "Host" /* 5131 */;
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
