// Module ID: 19707
// Function ID: 19708
// Name: conjureTips
// Dependencies: [19708, 19713, 19714, 2]

// Module 19707 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19708 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19713 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19714 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
