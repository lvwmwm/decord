// Module ID: 1454
// Function ID: 1455
// Name: ApexExperiment
// Dependencies: [1248, 2, 1455, 1457]

// Module 1454 (ApexExperiment)
import apex_ApexExperiment from "apex/ApexExperiment" /* 1455 */;
import apex_ApexTypes from "apex/ApexTypes" /* 1457 */;
import ApexExperimentStore from "ApexExperimentStore" /* 1248 */;
import size from "module_2" /* 2 */;

const apex_ApexExperimentDefault = apex_ApexExperiment;

const result = size.fileFinishedImporting("modules/experiments/apex/index.tsx");

export const ApexExperiment = apex_ApexExperiment.ApexExperiment;
export const ApexExperimentsMessage = apex_ApexTypes.ApexExperimentsMessage;
export const ExperimentName = apex_ApexTypes.ExperimentName;
export const createApexExperiment = apex_ApexExperimentDefault;
export { ApexExperimentStore };
