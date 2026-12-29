// Module ID: 6032
// Function ID: 6033
// Name: ExperimentDevToolsUtils
// Dependencies: [6033, 5828, 2]
// Exports: getExperimentVariantsForDevTools

// Module 6032 (ExperimentDevToolsUtils)
import ExperimentManager from "ExperimentManager" /* 5828 */;
import experiment2 from "experiment" /* 6033 */;
import size from "module_2" /* 2 */;

const obj = { id: -1, label: "Not Eligible", shortLabel: "Not Eligible", type: experiment2.Variation_Type.OVERRIDE };
const result = size.fileFinishedImporting("modules/experiments/devtools/ExperimentDevToolsUtils.tsx");

export function getExperimentVariantsForDevTools(experiment) {
  let variants;
  if (experiment.system !== ExperimentManager.ExperimentSystem.APEX) {
    variants = experiment.variants;
  } else {
    const items = [obj];
    variants = items.concat(experiment.variants);
  }
  return variants;
}
