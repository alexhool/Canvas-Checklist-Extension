import { AssignmentStatus, FinalAssignment } from '../../types/assignment';
import { deleteCustomTask } from './customTask';

// local storage backed assignment overrides
export interface CustomOverrides {
  [key: string]:
    | AssignmentStatus.COMPLETE
    | AssignmentStatus.UNFINISHED
    | AssignmentStatus.DELETED;
}

// ID isn't always present, so keep as many identifiers as possible
export async function setCustomOverride(
  id: string,
  course_id: string,
  platformKey: string,
  status:
    | AssignmentStatus.COMPLETE
    | AssignmentStatus.DELETED
    | AssignmentStatus.UNFINISHED
) {
  const key = `${platformKey}_overrides`;
  const overrideId = `${id}_${course_id}`;
  const overrides = (await chrome.storage.local.get(key))[key] || {};
  const newOverrides = {
    ...overrides,
    [overrideId]: status,
  };
  if (status === AssignmentStatus.DELETED) {
    delete newOverrides[overrideId];
    deleteCustomTask('gradescope_custom', id);
  }
  chrome.storage.local.set({ [key]: newOverrides });

  return newOverrides;
}

export async function getCustomOverrides(
  platformKey: string
): Promise<CustomOverrides> {
  const key = `${platformKey}_overrides`;
  const res = await chrome.storage.local.get(key);
  if (!(key in res)) return {};
  return res[key] || {};
}

export async function applyCustomOverrides(
  assignments: FinalAssignment[],
  platformKey: string
): Promise<FinalAssignment[]> {
  const overrides = await getCustomOverrides(platformKey);
  return assignments.map((a) => {
    const key = `${a.id}_${a.course_id}`;
    return {
      ...a,
      override_id: key in overrides ? key : '',
      marked_complete:
        key in overrides && overrides[key] === AssignmentStatus.COMPLETE,
    };
  });
}
