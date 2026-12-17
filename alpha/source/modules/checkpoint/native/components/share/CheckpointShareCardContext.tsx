// Module ID: 12861
// Function ID: 12862
// Name: CheckpointShareCardContext
// Dependencies: [19, 6283, 6281, 2]

// Module 12861 (CheckpointShareCardContext)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6281 */;
import react from "react" /* 19 */;
import CheckpointCardColors from "CheckpointCardColors" /* 6283 */;
import size from "module_2" /* 2 */;

const createContext = react.createContext;
const context = createContext(CheckpointCardColors.getCardColors(CheckpointCardColorPalette.CheckpointCardColorPalette.NONE));
const result = size.fileFinishedImporting("modules/checkpoint/native/components/share/CheckpointShareCardContext.tsx");

export const CheckpointShareCardColorsContext = context;
