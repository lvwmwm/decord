// Module ID: 19312
// Function ID: 19313
// Name: conjureTips
// Dependencies: [19313, 19320, 19321, 2]

// Module 19312 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19313 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19320 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19321 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
