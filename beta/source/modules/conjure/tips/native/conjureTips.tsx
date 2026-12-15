// Module ID: 19318
// Function ID: 19319
// Name: conjureTips
// Dependencies: [19319, 19326, 19327, 2]

// Module 19318 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19319 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19326 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19327 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
