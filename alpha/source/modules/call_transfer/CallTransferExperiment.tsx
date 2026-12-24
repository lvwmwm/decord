// Module ID: 12147
// Function ID: 12148
// Name: CallTransferExperiment
// Dependencies: [1456, 2]

// Module 12147 (CallTransferExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-11-remote-voice-controls", kind: "user", defaultConfig: { enabled: false, remoteControls: false }, variations: { 0: { enabled: false, remoteControls: false }, 1: { enabled: true, remoteControls: false }, 2: { enabled: true, remoteControls: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/call_transfer/CallTransferExperiment.tsx");

export const CallTransferExperiment = apexExperiment;
export const NO_EXPOSURE = { autoTrackExposure: false };
