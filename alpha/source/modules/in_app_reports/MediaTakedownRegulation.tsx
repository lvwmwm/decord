// Module ID: 5989
// Function ID: 5990
// Name: MediaTakedownRegulation
// Dependencies: [2]
// Exports: isMediaTakedownRegulation

// Module 5989 (MediaTakedownRegulation)
import size from "module_2" /* 2 */;

const MediaTakedownRegulation = { TIDA: "tida", UK_STOPNCII: "uk_stopncii", BRAZIL_ONLINE_SAFETY_OF_WOMEN: "brazil_online_safety_of_women" };
const result = size.fileFinishedImporting("modules/in_app_reports/MediaTakedownRegulation.tsx");

export { MediaTakedownRegulation };
export function isMediaTakedownRegulation(arg0) {
  const values = Object.values(obj);
  return values.includes(arg0);
}
