// Module ID: 5425
// Function ID: 5426
// Name: Video
// Dependencies: [5426, 2]

// Module 5425 (Video)
import DirectVideoDefault from "DirectVideo" /* 5426 */;
import size from "module_2" /* 2 */;

class Video {
  constructor(arg0) {
    return DirectVideoDefault(arg0, Video.onContainerResized);
  }
}
Video.onContainerResized = () => {

};
const result = size.fileFinishedImporting("../discord_common/js/packages/media-engine/native/ui/Video.tsx");

export default Video;
