// Module ID: 19122
// Function ID: 19123
// Name: conjureTips
// Dependencies: [19123, 19128, 19129, 2]

// Module 19122 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19123 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19128 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19129 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
