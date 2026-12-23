// Module ID: 13126
// Function ID: 13127
// Name: CheckpointShareCardContext
// Dependencies: [19, 6361, 6359, 2]

// Module 13126 (CheckpointShareCardContext)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6359 */;
import react from "react" /* 19 */;
import CheckpointCardColors from "CheckpointCardColors" /* 6361 */;
import size from "module_2" /* 2 */;

const createContext = react.createContext;
const context = createContext(CheckpointCardColors.getCardColors(CheckpointCardColorPalette.CheckpointCardColorPalette.NONE));
const result = size.fileFinishedImporting("modules/checkpoint/native/components/share/CheckpointShareCardContext.tsx");

export const CheckpointShareCardColorsContext = context;
