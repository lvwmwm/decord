// Module ID: 12891
// Function ID: 12892
// Name: CheckpointShareCardContext
// Dependencies: [19, 6293, 6291, 2]

// Module 12891 (CheckpointShareCardContext)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6291 */;
import react from "react" /* 19 */;
import CheckpointCardColors from "CheckpointCardColors" /* 6293 */;
import size from "module_2" /* 2 */;

const createContext = react.createContext;
const context = createContext(CheckpointCardColors.getCardColors(CheckpointCardColorPalette.CheckpointCardColorPalette.NONE));
const result = size.fileFinishedImporting("modules/checkpoint/native/components/share/CheckpointShareCardContext.tsx");

export const CheckpointShareCardColorsContext = context;
