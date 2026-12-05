// Module ID: 11869
// Function ID: 11870
// Name: InviteAcceptAgeGroupErrorsExperiment
// Dependencies: [1454, 2]
// Exports: getIsInviteAcceptAgeGroupErrorsEnabled

// Module 11869 (InviteAcceptAgeGroupErrorsExperiment)
import ApexExperiment from "ApexExperiment" /* 1454 */;
import size from "module_2" /* 2 */;

let obj = { name: "2026-09-invite-accept-age-group-errors", kind: "user", defaultConfig: { enabled: false }, variations: { 0: { enabled: false }, 1: { enabled: true } } };
const config = ApexExperiment.createApexExperiment(obj);
const result = size.fileFinishedImporting("modules/age_gate/experiments/InviteAcceptAgeGroupErrorsExperiment.tsx");

export function getIsInviteAcceptAgeGroupErrorsEnabled(invite_accept_error) {
  const obj = { location: invite_accept_error };
  return config.getConfig(obj).enabled;
}
