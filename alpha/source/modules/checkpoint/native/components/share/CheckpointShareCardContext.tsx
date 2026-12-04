// Module ID: 12452
// Function ID: 12453
// Name: CheckpointShareCardContext
// Dependencies: [19, 6169, 6167, 2]

// Module 12452 (CheckpointShareCardContext)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6167 */;
import react from "react" /* 19 */;
import CheckpointCardColors from "CheckpointCardColors" /* 6169 */;
import size from "module_2" /* 2 */;

const createContext = react.createContext;
const context = createContext(CheckpointCardColors.getCardColors(CheckpointCardColorPalette.CheckpointCardColorPalette.NONE));
const result = size.fileFinishedImporting("modules/checkpoint/native/components/share/CheckpointShareCardContext.tsx");

export const CheckpointShareCardColorsContext = context;
