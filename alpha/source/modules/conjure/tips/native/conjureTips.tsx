// Module ID: 19524
// Function ID: 19525
// Name: conjureTips
// Dependencies: [19525, 19532, 19533, 2]

// Module 19524 (conjureTips)
import ConjureBotPermissionsTip from "ConjureBotPermissionsTip" /* 19525 */;
import ConjureLiveBehindTip from "ConjureLiveBehindTip" /* 19532 */;
import ConjureIdeasIntroTip from "ConjureIdeasIntroTip" /* 19533 */;
import size from "module_2" /* 2 */;

const items = [ConjureBotPermissionsTip.CONJURE_BOT_PERMISSIONS_TIP, ConjureLiveBehindTip.CONJURE_LIVE_BEHIND_TIP, ConjureIdeasIntroTip.CONJURE_IDEAS_INTRO_TIP];
const result = size.fileFinishedImporting("modules/conjure/tips/native/conjureTips.tsx");

export const CONJURE_TIPS = items;
