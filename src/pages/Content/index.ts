import { CanvasLMSEntrypoint, CanvasLMSConfig } from './modules/plugins/canvas';
import {
  isGradescope,
  GradescopeEntrypoint,
} from './modules/plugins/gradescope';

/* 

Performance overhead on websites that aren't Canvas:

document.getElementById() is called once

*/
if (CanvasLMSConfig.isActive) {
  /*
  mutation observer waits for sidebar to load then injects content
  */

  console.log('Checklist for Canvas: Canvas detected');

  CanvasLMSEntrypoint();
} else if (isGradescope) {
  console.log('Checklist for Canvas: Gradescope detected');

  GradescopeEntrypoint();
}
