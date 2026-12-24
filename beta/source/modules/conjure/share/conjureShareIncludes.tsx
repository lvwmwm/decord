// Module ID: 12845
// Function ID: 12846
// Name: conjureShareIncludes
// Dependencies: [5551, 1114, 4497, 12846, 2]
// Exports: default

// Module 12845 (conjureShareIncludes)
import _modDef4497 from "module_4497" /* 4497 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5551 */;
import conjurePublishReview from "conjurePublishReview" /* 12846 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/conjure/share/conjureShareIncludes.tsx");

export default function conjureShareIncludes(supported_surfaces, label) {
  let intl;
  supported_surfaces = supported_surfaces.supported_surfaces;
  if (supported_surfaces == null) {
    supported_surfaces = [];
  }
  const items = [];
  if (supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL)) {
    const push = items.push;
    const obj = { icon: "app_channel", label, hint: intl.string(_modDef4497.xI4N6Q) };
    intl = tmp(1114).intl;
    push(obj);
  }
  const tmpResult = conjurePublishReview;
  const result = tmpResult.conjureReviewComponents(supported_surfaces);
  for (const item10033 of result) {
    let obj2 = { icon: null, label: null };
    ({ surface: obj3.icon, label: obj3.label } = item10033);
    let arr2 = items.push(obj2);
    continue;
  }
  return items;
};
