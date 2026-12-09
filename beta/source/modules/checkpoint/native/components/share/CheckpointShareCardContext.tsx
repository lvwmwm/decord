// Module ID: 12549
// Function ID: 12550
// Name: CheckpointShareCardContext
// Dependencies: [19, 6144, 6142, 2]

// Module 12549 (CheckpointShareCardContext)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6142 */;
import react from "react" /* 19 */;
import CheckpointCardColors from "CheckpointCardColors" /* 6144 */;
import size from "module_2" /* 2 */;

const createContext = react.createContext;
const context = createContext(CheckpointCardColors.getCardColors(CheckpointCardColorPalette.CheckpointCardColorPalette.NONE));
const result = size.fileFinishedImporting("modules/checkpoint/native/components/share/CheckpointShareCardContext.tsx");

export const CheckpointShareCardColorsContext = context;
