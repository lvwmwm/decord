// Module ID: 19449
// Function ID: 19450
// Name: conjureTips
// Dependencies: [19450, 19457, 19458, 2]

// Module 19449 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19450 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19457 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19458 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
