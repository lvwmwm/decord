// Module ID: 11312
// Function ID: 11313
// Name: ConjureEffortTiers
// Dependencies: [109, 11313, 1114, 4499, 2]
// Exports: conjureCanPickModel, conjureCeilingSupportsFast, conjureNormalizeFast, conjurePickTierModel, conjureTierDescription, conjureTierLabel, conjureTierModel, conjureWithTier

// Module 11312 (ConjureEffortTiers)
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureModelLabels from "ConjureModelLabels" /* 11313 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import size from "module_2" /* 2 */;

let tmp2;
const intl2 = tmp2(1114);
let closure_2 = ["thinking"];
let closure_3 = ["fast"];
let obj = { simple: _modDef4499.Mqb8mc, balanced: _modDef4499.zCZfA6, complex: _modDef4499["8l2atm"] };
const result = size.fileFinishedImporting("modules/conjure/model_settings/ConjureEffortTiers.tsx");

export function conjureTierLabel(value) {
  let stringResult = value;
  obj = ConjureModelLabels;
  const modelTierMessageResult = obj.modelTierMessage(value);
  if (null != modelTierMessageResult) {
    const intl = intl2.intl;
    stringResult = intl.string(modelTierMessageResult);
  }
  return stringResult;
}
export function conjureTierDescription(value) {
  const intl = intl2.intl;
  return intl.string(obj[value]);
}
export function conjureTierModel(settings, tiers, tier) {
  const models = settings.models;
  let model;
  if (models != null) {
    model = models[tier];
  }
  if (model == null) {
    model = tiers[tier].model;
  }
  if (model == null) {
    model = null;
  }
  return model;
}
export function conjureWithTier(tier, tier2) {
  let tmp = tier;
  if (tier2 !== tier.tier) {
    const thinking = tier.thinking;
    obj = { tier: tier2 };
    const merged = Object.assign(_objectWithoutProperties(tier, closure_2));
    tmp = obj;
  }
  return tmp;
}
export function conjurePickTierModel(settings, tier, arg2) {
  let obj2;
  obj = { models: obj2 };
  const merged = Object.assign(settings);
  obj2 = {};
  const merged1 = Object.assign(settings.models);
  obj2[tier] = arg2;
  return obj;
}
export function conjureCeilingSupportsFast(settings, tiers, main) {
  let models;
  let tier;
  ({ tier, models } = settings);
  let model;
  if (models != null) {
    model = models[tier];
  }
  if (model == null) {
    model = tiers[tier].model;
  }
  if (model == null) {
    model = null;
  }
  let tmp3 = null != model;
  if (tmp3) {
    const found = main.find((id) => id.id === model);
    let supports_fast;
    if (found != null) {
      supports_fast = found.supports_fast;
    }
    tmp3 = true === supports_fast;
  }
  return tmp3;
}
export function conjureNormalizeFast(conjurePickTierModelResult) {
  const fast = conjurePickTierModelResult.fast;
  const tmp = _objectWithoutProperties(conjurePickTierModelResult, closure_3);
  let tmp2 = tmp;
  if (true === fast) {
    obj = { fast: true };
    const merged = Object.assign(tmp);
    tmp2 = obj;
  }
  return tmp2;
}
export function conjureCanPickModel(choices) {
  return choices.main.length > 0;
}
