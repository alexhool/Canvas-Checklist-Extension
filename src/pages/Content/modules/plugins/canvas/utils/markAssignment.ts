import { setGradescopeOverride } from '../../../components/gradescope/utils/store';
import { FinalAssignment } from '../../../types';
import { AssignmentStatus, AssignmentType } from '../../../types/assignment';
import apiReq from '../../../utils/apiReq';

/* Mark an assignment either complete or incomplete via planner overrides.*/
function markGradescopeAssignment(
  complete: AssignmentStatus,
  assignment: FinalAssignment
): FinalAssignment {
  if (complete === AssignmentStatus.SEEN) return assignment; // shouldn't happen, just needed to make TS happy
  const retAssignment = { ...assignment };
  if (complete === AssignmentStatus.COMPLETE) {
    retAssignment.marked_complete = true;
  } else if (complete === AssignmentStatus.UNFINISHED) {
    retAssignment.marked_complete = false;
    retAssignment.submitted = false;
    retAssignment.graded = false;
  }
  setGradescopeOverride(
    assignment.id,
    assignment.plannable_id,
    assignment.name,
    assignment.due_at,
    complete
  );
  return retAssignment;
}

// Override ids created since the page loaded
const createdOverrides: Record<string, string> = {};

/* Mark an assignment either complete or incomplete via planner overrides.*/
function deleteAssignmentCanvas(assignment: FinalAssignment): void {
  const json = JSON.stringify({
    id: assignment.plannable_id,
  });
  apiReq('/v1/planner_notes/' + assignment.plannable_id, json, 'delete').catch(
    console.error
  );
}

/* Mark an assignment either complete or incomplete via planner overrides.*/
export default function markAssignmentCanvas(
  complete: AssignmentStatus,
  assignment: FinalAssignment
): FinalAssignment {
  if (assignment.type === AssignmentType.GRADESCOPE)
    return markGradescopeAssignment(complete, assignment);
  const retAssignment = { ...assignment };
  const overrideKey = `${assignment.type}/${assignment.plannable_id}`;
  // '0' marks an override whose id isn't known yet
  const overrideId =
    assignment.override_id && assignment.override_id !== '0'
      ? assignment.override_id
      : createdOverrides[overrideKey];
  const method = overrideId ? 'put' : 'post';
  if (complete === AssignmentStatus.DELETED) deleteAssignmentCanvas(assignment);
  else if (complete === AssignmentStatus.SEEN) {
    apiReq(
      `/v1/courses/${assignment.course_id}/discussion_topics/${assignment.id}`,
      '',
      'put',
      'read'
    ).catch(console.error);
    retAssignment.marked_complete = true;
  } else {
    const json = JSON.stringify({
      plannable_type: assignment.type.toString(),
      plannable_id: assignment.plannable_id,
      marked_complete: complete === AssignmentStatus.COMPLETE,
    });
    apiReq('/v1/planner/overrides', json, method, overrideId)
      .then((res) => {
        if (method === 'post' && res?.data?.id)
          createdOverrides[overrideKey] = res.data.id.toString();
      })
      .catch(console.error);
    retAssignment.marked_complete = complete === AssignmentStatus.COMPLETE;
    if (complete === AssignmentStatus.UNFINISHED && !assignment.override_id)
      retAssignment.override_id = '0';
  }
  return retAssignment;
}
