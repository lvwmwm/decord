// Module ID: 15542
// Function ID: 15543
// Name: ScreenShareDtxAvSyncExperiment
// Dependencies: [1453, 2]
// Exports: getScreenShareDtxAvSyncConfig

// Module 15542 (ScreenShareDtxAvSyncExperiment)
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

const defaultConfig = { dtxEnabled: false, avSyncDisabled: false };
const obj2 = { name: "2026-12-screen-share-dtx-av-sync", kind: "guild", defaultConfig, variations: { 0: { dtxEnabled: false, avSyncDisabled: false }, 1: { dtxEnabled: true, avSyncDisabled: false }, 2: { dtxEnabled: true, avSyncDisabled: true }, 3: { dtxEnabled: false, avSyncDisabled: true } } };
let config = ApexExperiment.createApexExperiment(obj2);
const result = size.fileFinishedImporting("modules/media_engine/ScreenShareDtxAvSyncExperiment.tsx");

export function getScreenShareDtxAvSyncConfig(guildId, RTCConnection) {
  let obj;
  if (null == guildId) {
    config = obj;
  } else {
    obj = { guildId, location: RTCConnection };
    config = config.getConfig(obj);
  }
  return config;
}
