// Module ID: 1390
// Function ID: 1391
// Name: LibdiscoreLaunchLatchBackend
// Dependencies: [4, 2]

// Module 1390 (LibdiscoreLaunchLatchBackend)
import logger_Logger from "logger/Logger" /* 4 */;
import size from "module_2" /* 2 */;

const logger = new logger_Logger.Logger("LibdiscoreLaunchLatchBackend");
const result = size.fileFinishedImporting("modules/experiments/apex/LibdiscoreLaunchLatchBackend.tsx");
class LibdiscoreLaunchLatchBackend {
  constructor(binding) {
    const merged = Object.assign({ failedOperations: null });
    merged[0] = new Set();
    merged.binding = binding;
    new Set();
    return merged;
  }
  command(sectionName, arg1) {
    let obj = arg1;
    if (arg1 === undefined) {
      obj = {};
    }
    const self = this;
    try {
      const _JSON = JSON;
      const binding = self.binding;
      const _JSON2 = JSON;
      const command = binding.command;
      const obj2 = { op: sectionName };
      const merged = Object.assign(obj);
      return parse(command(stringify(obj2)));
    } catch (tmp5) {
      const failedOperations = self.failedOperations;
      if (!failedOperations.has(sectionName)) {
        const failedOperations2 = self.failedOperations;
        failedOperations2.add(sectionName);
        const _HermesInternal = HermesInternal;
        logger.error("Unable to " + sectionName + " libdiscore launch latch", tmp5);
      }
    }
  }
  load() {
    return this.command("load");
  }
  loadPending() {
    return this.command("loadPending");
  }
  save(record) {
    const obj = { record };
    this.command("save", obj);
  }
  recordReceipt(receipt) {
    const obj = { receipt };
    this.command("recordReceipt", obj);
  }
  drainReceipts(kind) {
    const obj = { kind };
    let commandResult = this.command("drainReceipts", obj);
    if (commandResult == null) {
      commandResult = [];
    }
    return commandResult;
  }
  read(kind, unitId, name, applied, location) {
    const obj = { kind, unitId, name, applied, location };
    return this.command("read", obj);
  }
}
Object.defineProperty(LibdiscoreLaunchLatchBackend.prototype, "hasLoadFailure", {
  get: function hasLoadFailure() {
    const failedOperations = this.failedOperations;
    let hasItem = failedOperations.has("load");
    if (!hasItem) {
      const failedOperations2 = this.failedOperations;
      hasItem = failedOperations2.has("loadPending");
    }
    return hasItem;
  },
  set: undefined
});

export { LibdiscoreLaunchLatchBackend };
