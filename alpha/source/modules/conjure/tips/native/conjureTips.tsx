// Module ID: 19659
// Function ID: 19660
// Name: conjureTips
// Dependencies: [19660, 19667, 19668, 2]

// Module 19659 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19660 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19667 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19668 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
