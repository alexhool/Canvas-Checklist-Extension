import { GradescopeEntrypoint } from './runInGradescope';

export const isGradescope = window.location.hostname === 'www.gradescope.com';

export { GradescopeEntrypoint };
