// Module ID: 19256
// Function ID: 19257
// Name: conjureTips
// Dependencies: [19257, 19264, 19265, 2]

// Module 19256 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19257 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19264 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19265 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
