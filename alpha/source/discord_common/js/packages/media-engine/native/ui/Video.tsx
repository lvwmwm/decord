// Module ID: 5440
// Function ID: 5441
// Name: Video
// Dependencies: [5441, 2]

// Module 5440 (Video)
import DirectVideoDefault from "DirectVideo" /* 5441 */;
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
