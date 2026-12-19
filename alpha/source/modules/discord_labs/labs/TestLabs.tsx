// Module ID: 15967
// Function ID: 15968
// Name: TestLabs
// Dependencies: [15968, 1455, 2205, 15969, 2]

// Module 15967 (TestLabs)
import _modDef2205 from "module_2205" /* 2205 */;
import AssetRegistryDefault from "AssetRegistry" /* 15969 */;
import createLab_mod from "createLab" /* 15968 */;
import ApexExperiment_mod from "ApexExperiment" /* 1455 */;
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
obj5 = { name: _modDef2205.xRffm6, description: _modDef2205.VRqob5, visual: { type: "image", src: AssetRegistryDefault, alt: _modDef2205.ipB042, caption: _modDef2205["k2/+lR"] }, changes: _modDef2205.zmk81A, learnMoreUrl: "https://support.discord.com", details: _modDef2205["z8EBS/"], platforms: ["desktop"] };
({ type: "image", src: AssetRegistryDefault, alt: _modDef2205.ipB042, caption: _modDef2205["k2/+lR"] });
const items = [obj, ];
const obj7 = { content: { name: _modDef2205.DJFf84, description: _modDef2205.lWLqMp, changes: _modDef2205.nDFUWV, details: _modDef2205["032RyX"], platforms: ["desktop"] } };
const obj8 = { labId: "test-long-copy", experiment: ApexExperiment.createApexExperiment(obj9), isTreatment };
createLab = createLab_mod;
ApexExperiment = ApexExperiment_mod;
obj9 = { name: "2026-11-labs-test-long-copy", kind: "user", defaultConfig: { enabled: false }, variations: obj10 };
obj10 = { 1: null };
obj10[1] = { enabled: true };
const merged1 = Object.assign(createLab(obj8));
items[1] = obj7;
({ name: _modDef2205.DJFf84, description: _modDef2205.lWLqMp, changes: _modDef2205.nDFUWV, details: _modDef2205["032RyX"], platforms: ["desktop"] });
const result = size.fileFinishedImporting("modules/discord_labs/labs/TestLabs.tsx");

export const TEST_LABS = items;
