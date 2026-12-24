// Module ID: 5625
// Function ID: 5626
// Name: Video
// Dependencies: [5626, 2]

// Module 5625 (Video)
import DirectVideoDefault from "DirectVideo" /* 5626 */;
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
