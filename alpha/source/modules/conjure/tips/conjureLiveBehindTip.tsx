// Module ID: 19653
// Function ID: 19654
// Name: conjureLiveBehindTip
// Dependencies: [19621, 19654, 2]
// Exports: resolveLiveBehindTip

// Module 19653 (conjureLiveBehindTip)
import conjurePublishCard from "conjurePublishCard" /* 19621 */;
import conjureTipImpressions from "conjureTipImpressions" /* 19654 */;
import size from "module_2" /* 2 */;

function resolveLiveBehindTip(draftHasText) {
  let publish;
  let turn;
  ({ turn, publish } = draftHasText);
  if (null != turn) {
    if (!draftHasText.draftHasText) {
      let state;
      if (publish != null) {
        state = publish.state;
      }
      if ("action_needed" === state) {
        if (publish.isUpdate) {
          if (null == publish.disabledReason) {
            const status = publish.status;
            let safetyHold;
            if (status != null) {
              safetyHold = status.safetyHold;
            }
            if (true !== safetyHold) {
              let tmp10;
              if (tmp >= c3) {
                if (null == turn.publishCta) {
                  tmp10 = "hint";
                  conjureTipImpressions;
                } else {
                  conjurePublishCard;
                }
              }
              return tmp10;
            }
          }
        }
      }
    }
  }
  tmp10 = null;
}
const live_behind = "live_behind";
let c3 = 120000;
const result = size.fileFinishedImporting("modules/conjure/tips/conjureLiveBehindTip.tsx");

export const CONJURE_TIP_LIVE_BEHIND_IDLE_MS = 120000;
export const CONJURE_TIP_LIVE_BEHIND_COOLDOWN_MESSAGES = 10;
export { resolveLiveBehindTip };
export const CONJURE_LIVE_BEHIND_TIP_BASE = { id: "live_behind", priority: 2, resolve: resolveLiveBehindTip, dismissal: "session" };
