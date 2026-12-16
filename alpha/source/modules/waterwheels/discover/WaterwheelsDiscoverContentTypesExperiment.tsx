// Module ID: 9076
// Function ID: 9077
// Name: WaterwheelsDiscoverContentTypesExperiment
// Dependencies: [1088, 1454, 2]
// Exports: getDiscoverAnnouncementEnabled, trackDiscoverAnnouncementExposure

// Module 9076 (WaterwheelsDiscoverContentTypesExperiment)
import DurationsDefault from "Durations" /* 1088 */;
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

let items;
let obj2;
const announcement = "announcement";
const result = 10 * DurationsDefault.Millis.MINUTE;
let obj = { name: "2026-12-waterwheels-discover-content-types", kind: "user", defaultConfig: { contentTypes: [] }, variations: obj2 };
obj2 = { 0: { contentTypes: [] }, 1: null };
const obj3 = { contentTypes: items };
items = ["announcement"];
obj2[1] = obj3;
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result1 = size.fileFinishedImporting("modules/waterwheels/discover/WaterwheelsDiscoverContentTypesExperiment.tsx");

export const ANNOUNCEMENT_CONTENT_TYPE = "announcement";
export const DISCOVER_ANNOUNCEMENT_TTL_MS = result;
export const WaterwheelsDiscoverContentTypesExperiment = apexExperiment;
export function trackDiscoverAnnouncementExposure(WaterwheelsDiscoverPanel_str) {
  const obj = { location: WaterwheelsDiscoverPanel_str };
  const config = apexExperiment.getConfig(obj);
}
export function getDiscoverAnnouncementEnabled(fetchDehydrated) {
  const obj = { location: fetchDehydrated };
  const contentTypes = apexExperiment.getConfig(obj, { autoTrackExposure: false }).contentTypes;
  return contentTypes.includes(announcement);
}
