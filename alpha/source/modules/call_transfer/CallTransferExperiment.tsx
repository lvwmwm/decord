// Module ID: 11795
// Function ID: 11796
// Name: CallTransferExperiment
// Dependencies: [1454, 2]

// Module 11795 (CallTransferExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-11-remote-voice-controls", kind: "user", defaultConfig: { enabled: false, remoteControls: false }, variations: { 0: { enabled: false, remoteControls: false }, 1: { enabled: true, remoteControls: false }, 2: { enabled: true, remoteControls: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/call_transfer/CallTransferExperiment.tsx");

export const CallTransferExperiment = apexExperiment;
export const NO_EXPOSURE = { autoTrackExposure: false };
