// Module ID: 11315
// Function ID: 11316
// Name: ConjureEffortTiers
// Dependencies: [109, 11316, 1114, 4499, 2]
// Exports: conjureCanPickModel, conjureCeilingSupportsFast, conjureNormalizeFast, conjurePickTierModel, conjureTierDescription, conjureTierLabel, conjureTierModel, conjureWithTier

// Module 11315 (ConjureEffortTiers)
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureModelLabels from "ConjureModelLabels" /* 11316 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import size from "module_2" /* 2 */;

let tmp2;
const intl3 = tmp2(1114);
let closure_3 = ["thinking"];
let closure_4 = ["fast"];
const result = size.fileFinishedImporting("modules/conjure/model_settings/ConjureEffortTiers.tsx");

export function conjureTierLabel(value) {
  let stringResult = value;
  const obj = ConjureModelLabels;
  const modelTierMessageResult = obj.modelTierMessage(value);
  if (null != modelTierMessageResult) {
    const intl = intl3.intl;
    stringResult = intl.string(modelTierMessageResult);
  }
  return stringResult;
}
export function conjureTierDescription(value) {
  let stringResult;
  if ("simple" === value) {
    const intl2 = intl3.intl;
    stringResult = intl2.string(_modDef4499.CxCOHy);
  } else if ("complex" === value) {
    const intl = intl3.intl;
    stringResult = intl.string(_modDef4499["6EgzdB"]);
  }
  return stringResult;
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
    const obj = { tier: tier2 };
    const merged = Object.assign(_objectWithoutProperties(tier, closure_3));
    tmp = obj;
  }
  return tmp;
}
export function conjurePickTierModel(settings, tier, arg2) {
  let obj2;
  const obj = { models: obj2 };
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
  const tmp = _objectWithoutProperties(conjurePickTierModelResult, closure_4);
  let tmp2 = tmp;
  if (true === fast) {
    const obj = { fast: true };
    const merged = Object.assign(tmp);
    tmp2 = obj;
  }
  return tmp2;
}
export function conjureCanPickModel(choices) {
  return choices.main.length > 0;
}
