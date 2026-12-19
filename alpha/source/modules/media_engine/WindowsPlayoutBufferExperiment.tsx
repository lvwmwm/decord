// Module ID: 16411
// Function ID: 16412
// Name: WindowsPlayoutBufferExperiment
// Dependencies: [1455, 2]
// Exports: getWindowsPlayoutBufferExperimentConfig

// Module 16411 (WindowsPlayoutBufferExperiment)
import ApexExperiment from "ApexExperiment" /* 1455 */;
import size from "module_2" /* 2 */;

let obj2;
let obj = { kind: "user", name: "2026-10-windows-playout-buffer-duration", defaultConfig: { windowsOutputBufferDurationMs: null }, variations: obj2 };
obj2 = { 1: null, 2: { windowsOutputBufferDurationMs: 30 }, 3: { windowsOutputBufferDurationMs: 40 }, 4: { windowsOutputBufferDurationMs: 50 } };
obj2[4] = { windowsOutputBufferDurationMs: 60 };
const config = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/media_engine/WindowsPlayoutBufferExperiment.tsx");

export function getWindowsPlayoutBufferExperimentConfig(location) {
  const obj = { location: location.location };
  return config.getConfig(obj);
}
