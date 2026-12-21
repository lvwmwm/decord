// Module ID: 19031
// Function ID: 19032
// Name: react
// Dependencies: [19, 2]
// Exports: default

// Module 19031 (react)
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let current;

const result = size.fileFinishedImporting("modules/guilds_bar/native/hooks/useRecomputeBlocksOnChunkBaseChange.tsx");

export default function useRecomputeBlocksOnChunkBaseChange(set, arg1) {
  let closure_0 = set;
  let closure_1 = arg1;
  let closure_2 = react.useRef(set);
  const items = [set, arg1];
  const effect = react.useEffect(() => {
    if (ref2.current !== current) {
      ref2.current = current;
      current = ref.current;
      const tmp3 = null == current || current.state.isFirstLayout;
      if (!tmp3) {
        const blocks = current.computeBlocks();
      }
    }
  }, items);
};
