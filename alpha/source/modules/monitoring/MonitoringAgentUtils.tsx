// Module ID: 5947
// Function ID: 5948
// Name: MonitoringAgentUtils
// Dependencies: [1360, 2]
// Exports: addGlobalTag, getGlobalTagsArray

// Module 5947 (MonitoringAgentUtils)
import DesignIds from "DesignIds" /* 1360 */;
import size from "module_2" /* 2 */;

const obj = { design_id: DesignIds.DesignIds.DESIGN_TABS_IA };
const result = size.fileFinishedImporting("modules/monitoring/MonitoringAgentUtils.tsx");

export function addGlobalTag(arg0, arg1) {
  obj[arg0] = arg1;
}
export function getGlobalTagsArray() {
  const keys = Object.keys(obj);
  return keys.map((item) => "" + item + ":" + obj[item]);
}
