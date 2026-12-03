// Module ID: 19233
// Function ID: 19234
// Name: conjureTips
// Dependencies: [19234, 19239, 19240, 2]

// Module 19233 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19234 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19239 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19240 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
