import { compareTwoStrings } from 'string-similarity';
import { GradescopeTask } from '../../components/gradescope/types';
import { getSyncedCourses } from '../../components/gradescope/utils/scrape';
import {
  getCourseTasks,
  getGradescopeOverrides,
} from '../../components/gradescope/utils/store';
import migrateGradescopeToLocal from '../../components/gradescope/utils/migrate';
import { AssignmentDefaults } from '../../constants';
import { AssignmentType, FinalAssignment, Options } from '../../types';
import { AssignmentStatus } from '../../types/assignment';
import { processAssignmentList } from './useAssignments';

function getAssignmentURL(course: string, id: string) {
  if (!id) return `https://www.gradescope.com/courses/${course}`;
  return `https://www.gradescope.com/courses/${course}/assignments/${id}`;
}

// Closed rows without a link have no id
function taskId(task: GradescopeTask) {
  return task.id || `${task.gid}/${task.name}/${task.due_date}`;
}

function parseScore(status: string): [number, number] | null {
  try {
    const parts = status.split('/').map((s) => parseFloat(s.trim()));
    if (parts.length === 2) return [parts[0], parts[1]];
    return null;
  } catch (e) {
    console.error(e);
    return null;
  }
}

function convertToAssignment(
  task: GradescopeTask,
  canvasCourse: string
): FinalAssignment {
  const parsedScore = parseScore(task.status) || null;
  return {
    ...AssignmentDefaults,
    name: task.name,
    id: taskId(task),
    plannable_id: task.gid, // placeholder field b/c this is needed to link overrides
    type: AssignmentType.GRADESCOPE,
    html_url: getAssignmentURL(task.gid, task.id),
    due_at: task.due_date,
    course_id: canvasCourse,
    submitted: task.status !== 'No Submission',
    graded: !!parsedScore,
    points_possible: parsedScore ? parsedScore[1] : 0,
    score: parsedScore ? parsedScore[0] : 0,
  };
}

async function getCourseTasksAndOverrides(
  gid: string
): Promise<GradescopeTask[]> {
  const [tasks, overrides] = await Promise.all([
    getCourseTasks(gid),
    getGradescopeOverrides(gid),
  ]);
  const gscopeStatus = {
    [AssignmentStatus.COMPLETE]: 'Submitted',
    [AssignmentStatus.UNFINISHED]: 'No Submission',
    [AssignmentStatus.DELETED]: 'deleted',
  };

  return tasks
    .map((task) => {
      const ov = overrides.filter(
        (o) =>
          o.id === taskId(task) &&
          o.gid === task.gid &&
          o.name === task.name &&
          o.due_date === task.due_date
      );
      if (ov.length)
        return {
          ...task,
          status: gscopeStatus[ov[0].status],
        };
      return task;
    })
    .filter((t) => t.status !== 'deleted');
}

async function getAllGradescope(): Promise<FinalAssignment[]> {
  await migrateGradescopeToLocal();
  const courses = await getSyncedCourses();
  const gscopeIds = Object.keys(courses);
  if (!gscopeIds.length) return [];
  // get each course's tasks in parallel
  const reqs = gscopeIds.map((gid) =>
    (async () =>
      (await getCourseTasksAndOverrides(gid)).map((a) =>
        convertToAssignment(a, courses[gid])
      ))()
  );
  // combine lists
  return (await Promise.all(reqs)).reduce((sum, a) => sum.concat(a), []);
}

async function processAssignments(
  startDate: Date,
  endDate: Date,
  options: Options
): Promise<FinalAssignment[]> {
  if (options.GSCOPE_INT_disabled) return [];
  const assignments: FinalAssignment[] = await getAllGradescope();
  const ret = processAssignmentList(
    assignments,
    startDate,
    endDate,
    options,
    () => false
  );
  return ret;
}

// Numbers in a name, like the 4 in Lab 4
function nameNumbers(name: string) {
  return (name.match(/\d+/g) || []).map(Number).join(',');
}

// Leading zeros dropped, so Lab 04 reads as Lab 4
function normalizeName(name: string) {
  return name.replace(/\d+/g, (digits) => digits.replace(/^0+(?=\d)/, ''));
}

// check if a Gradescope assignment is already listed in Canvas
export function isDuplicateAssignment(a: FinalAssignment, b: FinalAssignment) {
  return (
    a.course_id === b.course_id &&
    // Within an hour either way
    Math.abs(new Date(a.due_at).valueOf() - new Date(b.due_at).valueOf()) <=
      60 * 60 * 1000 &&
    nameNumbers(a.name) === nameNumbers(b.name) &&
    compareTwoStrings(normalizeName(a.name), normalizeName(b.name)) >= 0.8
  );
}

export default async function loadGradescopeAssignments(
  startDate: Date,
  endDate: Date,
  options: Options
) {
  return await processAssignments(startDate, endDate, options);
}
