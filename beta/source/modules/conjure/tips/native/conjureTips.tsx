// Module ID: 18694
// Function ID: 18695
// Name: conjureTips
// Dependencies: [18695, 18701, 18702, 2]

// Module 18694 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 18695 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 18701 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 18702 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
