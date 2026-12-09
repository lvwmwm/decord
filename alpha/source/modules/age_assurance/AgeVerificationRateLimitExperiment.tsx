// Module ID: 8050
// Function ID: 8051
// Name: AgeVerificationRateLimitExperiment
// Dependencies: [1453, 7998, 2]
// Exports: isAgeVerificationRateLimitUxEnabled

// Module 8050 (AgeVerificationRateLimitExperiment)
import SafetyHubUtils from "SafetyHubUtils" /* 7998 */;
import ApexExperiment from "ApexExperiment" /* 1453 */;
import size from "module_2" /* 2 */;

let obj2;
let obj = { kind: "user", name: "2026-12-age-verification-rate-limit-ux", defaultConfig: { enabled: false }, variations: obj2 };
obj2 = { 1: null };
obj2[1] = { enabled: true };
const config = ApexExperiment.createApexExperiment(obj);
let result = size.fileFinishedImporting("modules/age_assurance/AgeVerificationRateLimitExperiment.tsx");

export function isAgeVerificationRateLimitUxEnabled(age_verification_rate_limit) {
  const obj = SafetyHubUtils;
  const result = obj.isCurrentUserSuspended();
  let enabled = !result;
  if (enabled) {
    const obj2 = { location: age_verification_rate_limit };
    enabled = config.getConfig(obj2).enabled;
  }
  return enabled;
}
