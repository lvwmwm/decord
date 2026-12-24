// Module ID: 13067
// Function ID: 13068
// Name: PerUploadSensitiveMediaFeedbackExperiment
// Dependencies: [1456, 2]
// Exports: shouldRequirePerUploadSelection

// Module 13067 (PerUploadSensitiveMediaFeedbackExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-12-per-upload-sensitive-media-feedback", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const config = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/explicit_media_redaction/experiments/PerUploadSensitiveMediaFeedbackExperiment.tsx");

export function shouldRequirePerUploadSelection(length) {
  let enabled;
  enabled = length > 1 && config.getConfig({ location: "handleSenderFalsePositiveFlow" }, { autoTrackExposure: enabled }).enabled;
  return enabled;
}
