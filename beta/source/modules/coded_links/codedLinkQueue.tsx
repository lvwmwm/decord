// Module ID: 19853
// Function ID: 19854
// Name: codedLinkQueue
// Dependencies: [3, 19854, 2]
// Exports: queueMessageLinkFetch

// Module 19853 (codedLinkQueue)
import LoggerDefault from "Logger" /* 3 */;
import _modDef19854 from "module_19854" /* 19854 */;
import size from "module_2" /* 2 */;

const logger = new LoggerDefault("codedLinkQueue");
const tmp2 = new LoggerDefault("codedLinkQueue");
const obj = new _modDef19854({ concurrency: 5, intervalCap: 10, interval: 2000 });
obj.on("add", () => {
  if (obj.size > 0) {
    logger.warn("Message link fetch queue backlog:", tmp.size);
  }
});
const result = size.fileFinishedImporting("modules/coded_links/codedLinkQueue.tsx");

export function queueMessageLinkFetch(arg0) {
  obj.add(arg0);
}
