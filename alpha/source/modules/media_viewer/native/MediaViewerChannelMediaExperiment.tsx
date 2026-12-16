// Module ID: 12027
// Function ID: 12028
// Name: MediaViewerChannelMediaExperiment
// Dependencies: [1454, 2]
// Exports: getIsMediaViewerChannelMediaEnabled

// Module 12027 (MediaViewerChannelMediaExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

let obj2;
let obj = { name: "2026-12-media-viewer-channel-media", kind: "user", defaultConfig: { enabled: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { enabled: true };
const config = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/media_viewer/native/MediaViewerChannelMediaExperiment.tsx");

export function getIsMediaViewerChannelMediaEnabled(handleMessagesTapImage) {
  const obj = { location: handleMessagesTapImage };
  return config.getConfig(obj).enabled;
}
