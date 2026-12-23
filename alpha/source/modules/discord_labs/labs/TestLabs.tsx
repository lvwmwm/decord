// Module ID: 16094
// Function ID: 16095
// Name: TestLabs
// Dependencies: [16095, 1456, 2238, 16096, 2]

// Module 16094 (TestLabs)
import _modDef2238 from "module_2238" /* 2238 */;
import AssetRegistryDefault from "AssetRegistry" /* 16096 */;
import createLab_mod from "createLab" /* 16095 */;
import ApexExperiment_mod from "ApexExperiment" /* 1456 */;
import size from "module_2" /* 2 */;

let ApexExperiment;
let obj10;
let obj3;
let obj4;
let obj5;
let obj9;
function isTreatment(enabled) {
  return enabled.enabled;
}
const obj = { content: obj5 };
const obj2 = { labId: "test-image", experiment: ApexExperiment.createApexExperiment(obj3), isTreatment };
let createLab = createLab_mod;
ApexExperiment = ApexExperiment_mod;
obj3 = { name: "2026-12-labs-test", kind: "user", defaultConfig: { enabled: false }, variations: obj4 };
obj4 = { 1: null };
obj4[1] = { enabled: true };
const merged = Object.assign(createLab(obj2));
obj5 = { name: _modDef2238.xRffm6, description: _modDef2238.VRqob5, visual: { type: "image", src: AssetRegistryDefault, alt: _modDef2238.ipB042, caption: _modDef2238["k2/+lR"] }, changes: _modDef2238.zmk81A, learnMoreUrl: "https://support.discord.com", details: _modDef2238["z8EBS/"], platforms: ["desktop"] };
({ type: "image", src: AssetRegistryDefault, alt: _modDef2238.ipB042, caption: _modDef2238["k2/+lR"] });
const items = [obj, ];
const obj7 = { content: { name: _modDef2238.DJFf84, description: _modDef2238.lWLqMp, changes: _modDef2238.nDFUWV, details: _modDef2238["032RyX"], platforms: ["desktop"] } };
const obj8 = { labId: "test-long-copy", experiment: ApexExperiment.createApexExperiment(obj9), isTreatment };
createLab = createLab_mod;
ApexExperiment = ApexExperiment_mod;
obj9 = { name: "2026-11-labs-test-long-copy", kind: "user", defaultConfig: { enabled: false }, variations: obj10 };
obj10 = { 1: null };
obj10[1] = { enabled: true };
const merged1 = Object.assign(createLab(obj8));
items[1] = obj7;
({ name: _modDef2238.DJFf84, description: _modDef2238.lWLqMp, changes: _modDef2238.nDFUWV, details: _modDef2238["032RyX"], platforms: ["desktop"] });
const result = size.fileFinishedImporting("modules/discord_labs/labs/TestLabs.tsx");

export const TEST_LABS = items;
