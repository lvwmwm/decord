// Module ID: 19111
// Function ID: 19112
// Name: conjureTips
// Dependencies: [19112, 19117, 19118, 2]

// Module 19111 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19112 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19117 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19118 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
