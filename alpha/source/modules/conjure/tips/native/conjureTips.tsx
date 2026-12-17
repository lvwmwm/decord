// Module ID: 19480
// Function ID: 19481
// Name: conjureTips
// Dependencies: [19481, 19488, 19489, 2]

// Module 19480 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19481 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19488 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19489 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
