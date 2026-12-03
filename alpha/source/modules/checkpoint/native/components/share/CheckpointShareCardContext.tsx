// Module ID: 12385
// Function ID: 12386
// Name: CheckpointShareCardContext
// Dependencies: [19, 6105, 6103, 2]

// Module 12385 (CheckpointShareCardContext)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6103 */;
import react from "react" /* 19 */;
import CheckpointCardColors from "CheckpointCardColors" /* 6105 */;
import size from "module_2" /* 2 */;

const createContext = react.createContext;
const context = createContext(CheckpointCardColors.getCardColors(CheckpointCardColorPalette.CheckpointCardColorPalette.NONE));
const result = size.fileFinishedImporting("modules/checkpoint/native/components/share/CheckpointShareCardContext.tsx");

export const CheckpointShareCardColorsContext = context;
