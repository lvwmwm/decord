// Module ID: 19319
// Function ID: 19320
// Name: conjureTips
// Dependencies: [19320, 19327, 19328, 2]

// Module 19319 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19320 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19327 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19328 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
