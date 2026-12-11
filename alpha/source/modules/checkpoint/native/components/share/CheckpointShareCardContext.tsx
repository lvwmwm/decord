// Module ID: 12628
// Function ID: 12629
// Name: CheckpointShareCardContext
// Dependencies: [19, 6195, 6193, 2]

// Module 12628 (CheckpointShareCardContext)
import CheckpointCardColorPalette from "CheckpointCardColorPalette" /* 6193 */;
import react from "react" /* 19 */;
import CheckpointCardColors from "CheckpointCardColors" /* 6195 */;
import size from "module_2" /* 2 */;

const createContext = react.createContext;
const context = createContext(CheckpointCardColors.getCardColors(CheckpointCardColorPalette.CheckpointCardColorPalette.NONE));
const result = size.fileFinishedImporting("modules/checkpoint/native/components/share/CheckpointShareCardContext.tsx");

export const CheckpointShareCardColorsContext = context;
