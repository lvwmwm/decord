// Module ID: 5081
// Function ID: 5082
// Name: Kv
// Dependencies: [5076, 2]

// Module 5081 (Kv)
import Host2 from "Host" /* 5076 */;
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
