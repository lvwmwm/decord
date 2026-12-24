// Module ID: 13136
// Function ID: 13137
// Name: CheckpointShareCardContext
// Dependencies: [19, 6363, 6361, 2]

// Module 13136 (CheckpointShareCardContext)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6361 */;
import react from "react" /* 19 */;
import CheckpointCardColors from "CheckpointCardColors" /* 6363 */;
import size from "module_2" /* 2 */;

const createContext = react.createContext;
const context = createContext(CheckpointCardColors.getCardColors(CheckpointCardColorPalette.CheckpointCardColorPalette.NONE));
const result = size.fileFinishedImporting("modules/checkpoint/native/components/share/CheckpointShareCardContext.tsx");

export const CheckpointShareCardColorsContext = context;
