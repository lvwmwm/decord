// Module ID: 19643
// Function ID: 19644
// Name: conjureTips
// Dependencies: [19644, 19651, 19652, 2]

// Module 19643 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19644 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19651 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19652 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
