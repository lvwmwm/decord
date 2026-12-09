// Module ID: 5078
// Function ID: 5079
// Name: Kv
// Dependencies: [5073, 2]

// Module 5078 (Kv)
import Host2 from "Host" /* 5073 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/kv-storage/js/api/Kv.tsx");
class Kv {
  static databases() {
    const Host = Host2.Host;
    return Host.list();
  }
  static optimize(arg0) {
    const Host = Host2.Host;
    return Host.optimize(arg0);
  }
}

export { Kv };
