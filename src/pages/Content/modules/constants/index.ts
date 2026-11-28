import { FinalAssignment, Options } from '../types';
import JSONAssignmentDefaults from './defaults/assignmentDefaults.json';
import JSONOptionsDefaults from './defaults/optionsDefaults.json';

export const MAX_MARKED_ASSIGNMENTS = 400;

export const AssignmentDefaults = JSONAssignmentDefaults as FinalAssignment;
export const OptionsDefaults = JSONOptionsDefaults as Options;

// export const THEME_COLOR = '#ec412d';
export const THEME_COLOR = 'var(--ic-brand-global-nav-bgd)';
export const THEME_COLOR_LIGHT = 'rgba(199, 205, 209)';

export const CLIENT_ID_LENGTH = 9;

export const HOME_WEBSITE = 'https://www.tasksforcanvas.info';
export const UNINSTALL_URL = 'https://www.tasksforcanvas.info/uninstall';
export const INSTALL_URL = 'https://www.tasksforcanvas.info/getting-started';
export const EXPERIMENT_CONFIG_URL =
  'https://canvas-task-static.onrender.com/live.json';

export const REPO_URL =
  'https://github.com/alexhool/Canvas-Checklist-Extension';
export const SUPPORT_URL = REPO_URL + '/issues';

// First line of a custom task's details
export const CUSTOM_TASK_HEADER = 'Created using Checklist for Canvas';
// Custom tasks made by Tasks for Canvas
export const LEGACY_CUSTOM_TASK_HEADER = 'Created using Tasks for Canvas';

// for platforms that don't have dashboard colors by default
export const DEFAULT_DASHBOARD_COLORS = [
  '#4989F4',
  '#DC4B3F',
  '#7E57C2',
  '#1AA260',
  '#FFB300',
];
