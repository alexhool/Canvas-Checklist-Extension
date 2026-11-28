import { FinalAssignment, Options } from '../types';
import JSONAssignmentDefaults from './defaults/assignmentDefaults.json';
import JSONOptionsDefaults from './defaults/optionsDefaults.json';

export const MAX_MARKED_ASSIGNMENTS = 400;

export const AssignmentDefaults = JSONAssignmentDefaults as FinalAssignment;
export const OptionsDefaults = JSONOptionsDefaults as Options;

// export const THEME_COLOR = '#ec412d';
export const THEME_COLOR = 'var(--ic-brand-global-nav-bgd)';
export const THEME_COLOR_LIGHT = 'rgba(199, 205, 209)';

export const REPO_URL =
  'https://github.com/alexhool/Canvas-Checklist-Extension';
export const SUPPORT_URL = REPO_URL + '/issues';

// First line of a custom task's details
export const CUSTOM_TASK_HEADER = 'Created using Checklist for Canvas';
// Custom tasks made by Tasks for Canvas
export const LEGACY_CUSTOM_TASK_HEADER = 'Created using Tasks for Canvas';
