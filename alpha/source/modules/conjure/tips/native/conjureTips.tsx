// Module ID: 19645
// Function ID: 19646
// Name: conjureTips
// Dependencies: [19646, 19653, 19654, 2]

// Module 19645 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19646 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19653 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19654 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
