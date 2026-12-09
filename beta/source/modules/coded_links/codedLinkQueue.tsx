// Module ID: 12955
// Function ID: 12956
// Name: codedLinkQueue
// Dependencies: [3, 12956, 2]
// Exports: queueMessageLinkFetch

// Module 12955 (codedLinkQueue)
import LoggerDefault from "Logger" /* 3 */;
import _modDef12956 from "module_12956" /* 12956 */;
import size from "module_2" /* 2 */;

const logger = new LoggerDefault("codedLinkQueue");
const tmp2 = new LoggerDefault("codedLinkQueue");
const obj = new _modDef12956({ concurrency: 5, intervalCap: 10, interval: 2000 });
obj.on("add", () => {
  if (obj.size > 0) {
    logger.warn("Message link fetch queue backlog:", tmp.size);
  }
});
const result = size.fileFinishedImporting("modules/coded_links/codedLinkQueue.tsx");

export function queueMessageLinkFetch(arg0) {
  obj.add(arg0);
}
