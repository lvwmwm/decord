// Module ID: 11366
// Function ID: 11367
// Name: conjureContextualComposerConfig
// Dependencies: [4499, 11367, 2]
// Exports: getConjureContextualComposerConfig

// Module 11366 (conjureContextualComposerConfig)
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureCustomWidget from "ConjureCustomWidget" /* 11367 */;
import size from "module_2" /* 2 */;

let items;
let items1;
let items2;
let items3;
let items4;
let items5;
let items6;
let items7;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
const obj = { profile_widget: obj2, app: obj3, bot: obj4, voice_channel: obj5, overlay: obj6, automod: obj7, personal: obj8, server: obj9 };
obj2 = { title: _modDef4499.KSdl8e, body: _modDef4499["16yJd1"], placeholder: _modDef4499.EHIeGB, bullets: items, composePrompt: ConjureCustomWidget.composeConjureCustomWidgetPrompt };
items = [_modDef4499.cxedSL, _modDef4499.WrHO5V, _modDef4499.ycJ3Do];
obj3 = { title: _modDef4499["/pVpCa"], body: _modDef4499.kotO1q, placeholder: _modDef4499.Ne8jZd, bullets: items1 };
items1 = [_modDef4499["0cwJX3"], _modDef4499["Y3YHm+"], _modDef4499.eH3q9k];
obj4 = { title: _modDef4499.yVtKCT, body: _modDef4499.NZEhuA, placeholder: _modDef4499.HBpObq, bullets: items2 };
items2 = [_modDef4499.PmJlyU, _modDef4499["Xxe65+"], _modDef4499["h8ebC/"]];
obj5 = { title: _modDef4499.pWK0Ev, body: _modDef4499.U3oSGT, placeholder: _modDef4499.AzQKnJ, bullets: items3 };
items3 = [_modDef4499["nf+QXw"], _modDef4499.JLlEDA, _modDef4499.OkQlBh];
obj6 = { title: _modDef4499.x1uCmM, body: _modDef4499.hLY28w, placeholder: _modDef4499.HENdNZ, bullets: items4 };
items4 = [_modDef4499["3y+vV3"], _modDef4499["1wrKlB"], _modDef4499.cIHsG9];
obj7 = { title: _modDef4499["yJe+lV"], body: _modDef4499.o6IWKC, placeholder: _modDef4499.JrTFEz, bullets: items5 };
items5 = [_modDef4499.n6eCKV, _modDef4499.F9JYR9, _modDef4499["9MA9QB"]];
obj8 = { title: _modDef4499.bAWxcH, body: _modDef4499.WHVhep, placeholder: _modDef4499.vEkenh, bullets: items6 };
items6 = [_modDef4499["0DrghP"], _modDef4499.skGx4Q, _modDef4499.RRVoWR];
obj9 = { title: _modDef4499.G0N35R, body: _modDef4499.JMKCxT, placeholder: _modDef4499["8NeF2H"], bullets: items7 };
items7 = [_modDef4499.VWpGcC, _modDef4499.hxJ6rv, _modDef4499.HqodCQ];
const result = size.fileFinishedImporting("modules/conjure/contextual_composer/conjureContextualComposerConfig.tsx");

export function getConjureContextualComposerConfig(surface) {
  return obj[surface];
}
