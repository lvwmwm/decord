// Module ID: 19310
// Function ID: 19311
// Name: ConjureLandingModelChoices
// Dependencies: [2]
// Exports: landingModelChoices

// Module 19310 (ConjureLandingModelChoices)
import size from "module_2" /* 2 */;

let closure_0 = { main: [], subagent: [], thinking: ["low", "medium", "high", "xhigh", "max"] };
const result = size.fileFinishedImporting("modules/conjure/create/ConjureLandingModelChoices.tsx");

export function landingModelChoices() {
  return closure_0;
}
export const CONJURE_DEFAULT_TIER_SETTINGS = { tier: "balanced" };
export const CONJURE_LANDING_TIER_SEATS = { simple: { thinking: "high" }, balanced: { thinking: "high" }, complex: { thinking: "high" } };
