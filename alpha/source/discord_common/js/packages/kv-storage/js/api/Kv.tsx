// Module ID: 5291
// Function ID: 5292
// Name: Kv
// Dependencies: [5286, 2]

// Module 5291 (Kv)
import Host2 from "Host" /* 5286 */;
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
