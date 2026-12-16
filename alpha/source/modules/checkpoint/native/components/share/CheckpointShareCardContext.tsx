// Module ID: 12793
// Function ID: 12794
// Name: CheckpointShareCardContext
// Dependencies: [19, 6268, 6266, 2]

// Module 12793 (CheckpointShareCardContext)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6266 */;
import react from "react" /* 19 */;
import CheckpointCardColors from "CheckpointCardColors" /* 6268 */;
import size from "module_2" /* 2 */;

const createContext = react.createContext;
const context = createContext(CheckpointCardColors.getCardColors(CheckpointCardColorPalette.CheckpointCardColorPalette.NONE));
const result = size.fileFinishedImporting("modules/checkpoint/native/components/share/CheckpointShareCardContext.tsx");

export const CheckpointShareCardColorsContext = context;
