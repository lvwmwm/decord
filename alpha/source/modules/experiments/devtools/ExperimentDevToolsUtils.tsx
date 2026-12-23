// Module ID: 6031
// Function ID: 6032
// Name: ExperimentDevToolsUtils
// Dependencies: [6032, 5827, 2]
// Exports: getExperimentVariantsForDevTools

// Module 6031 (ExperimentDevToolsUtils)
import ExperimentManager from "ExperimentManager" /* 5827 */;
import experiment2 from "experiment" /* 6032 */;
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
