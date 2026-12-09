// Module ID: 20148
// Function ID: 20149
// Name: VoiceCallTriggerPointExperiment
// Dependencies: [5609, 5606, 2]

// Module 20148 (VoiceCallTriggerPointExperiment)
import ExperimentConstants from "ExperimentConstants" /* 5609 */;
import createExperiment from "module_5606" /* 5606 */;
import size from "module_2" /* 2 */;

let items;
const CommonTriggerPoints = ExperimentConstants.CommonTriggerPoints;
const obj = { kind: "guild", id: "2026-04_voice_call_trigger_point", label: "Voice Call Trigger Point Experiment", commonTriggerPoint: CommonTriggerPoints.VOICE_CALL, defaultConfig: { enabled: false }, treatments: items };
items = [{ id: 1, label: "Treatment", config: { enabled: true } }];
const experiment = createExperiment.createExperiment(obj);
const result = size.fileFinishedImporting("modules/voice_calls/VoiceCallTriggerPointExperiment.tsx");

export default experiment;
