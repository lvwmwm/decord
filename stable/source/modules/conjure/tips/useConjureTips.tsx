// Module ID: 19308
// Function ID: 19309
// Name: useConjureTips
// Dependencies: [19, 19309, 19312, 19314, 19311, 19317, 19313, 2]
// Exports: default

// Module 19308 (useConjureTips)
import conjureIdeasIntroTip from "conjureIdeasIntroTip" /* 19309 */;
import conjureTipDismissals from "conjureTipDismissals" /* 19311 */;
import conjureLiveBehindTip from "conjureLiveBehindTip" /* 19312 */;
import conjureTipImpressions from "conjureTipImpressions" /* 19313 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

let items = [conjureIdeasIntroTip.CONJURE_TIP_IDEAS_INTRO_IDLE_MS, conjureIdeasIntroTip.CONJURE_TIP_IDEAS_INTRO_UNPUBLISHED_IDLE_MS, conjureLiveBehindTip.CONJURE_TIP_LIVE_BEHIND_IDLE_MS];
let result = size.fileFinishedImporting("modules/conjure/tips/useConjureTips.tsx");

export default function useConjureTips(arg0, arg1, arg2, arg3, arg4) {
  let closure_0;
  let context;
  let found;
  _require = arg1;
  const tmp = require("useConjureTipContext")(arg1, arg2, arg3, arg4, items);
  importDefault = tmp;
  let obj = require("conjureTipDismissals");
  const conjureTipDismissalsVersion = obj.useConjureTipDismissalsVersion();
  let obj2 = require("conjureIdeasIntroTip");
  const retireIdeasIntroTip = obj2.useRetireIdeasIntroTip(arg1, arg2);
  const obj3 = require("conjureTipSelection");
  const conjureTips = obj3.selectConjureTips(arg0, tmp, tmp.isDismissed);
  items = [, ];
  ({ callout: arr[0], hint: arr[1] } = conjureTips);
  found = items.filter((item) => null != item);
  const effect = react.useEffect(() => {
    const timestamp = Date.now();
    const iter = found[Symbol.iterator]();
    while (iter !== undefined) {
      let tip = iter.next().tip;
      let tmp3 = tip;
      if (0 !== context.messagesSinceShown(tip.id)) {
        let obj = conjureTipImpressions;
        let result = obj.recordConjureTipImpression(closure_0, tmp3.id, timestamp);
      }
      continue;
    }
  });
  return found.map((tip) => {
    let fn;
    let obj2;
    let obj = { options: obj2 };
    const merged = Object.assign(tip);
    obj2 = { context, dismiss: fn };
    fn = undefined;
    if (null != tip.tip.dismissal) {
      fn = () => {
        const obj = conjureTipDismissals;
        return obj.dismissConjureTip(tip.tip, tip);
      };
    }
    return obj;
  });
};
