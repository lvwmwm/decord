// Module ID: 15681
// Function ID: 15682
// Name: MobileShareSheetAttachmentEditingExperiment
// Dependencies: [1455, 2]

// Module 15681 (MobileShareSheetAttachmentEditingExperiment)
import ApexExperiment from "ApexExperiment" /* 1455 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-12-mobile-share-sheet-attachment-editing", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/share/native/MobileShareSheetAttachmentEditingExperiment.tsx");

export default apexExperiment;
