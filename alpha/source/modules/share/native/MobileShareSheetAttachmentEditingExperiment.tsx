// Module ID: 15803
// Function ID: 15804
// Name: MobileShareSheetAttachmentEditingExperiment
// Dependencies: [1456, 2]

// Module 15803 (MobileShareSheetAttachmentEditingExperiment)
import ApexExperiment from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

const obj = { name: "2026-12-mobile-share-sheet-attachment-editing", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const apexExperiment = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/share/native/MobileShareSheetAttachmentEditingExperiment.tsx");

export default apexExperiment;
