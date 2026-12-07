import { AssignmentDefaults } from '../../constants';
import { FinalAssignment } from '../../types';
import { isDuplicateAssignment } from './loadGradescope';

function assignment(
  name: string,
  due_at: string,
  course_id = '1'
): FinalAssignment {
  return { ...AssignmentDefaults, name, due_at, course_id };
}

test('Same lab seconds apart is a duplicate', () => {
  const canvas = assignment('Lab 4', '2026-12-07T04:59:59Z');
  const gradescope = assignment('Lab 4', '2026-12-07T04:59:00Z');
  expect(isDuplicateAssignment(gradescope, canvas)).toBe(true);
});

test('Deadlines across midnight are duplicates', () => {
  const canvas = assignment('Lab 4', '2026-12-07T04:59:00Z');
  const gradescope = assignment('Lab 4', '2026-12-07T05:00:00Z');
  expect(isDuplicateAssignment(gradescope, canvas)).toBe(true);
  expect(isDuplicateAssignment(canvas, gradescope)).toBe(true);
});

test('Deadlines exactly an hour apart are duplicates', () => {
  const canvas = assignment('Lab 4', '2026-12-07T04:59:00Z');
  const gradescope = assignment('Lab 4', '2026-12-07T03:59:00Z');
  expect(isDuplicateAssignment(gradescope, canvas)).toBe(true);
});

test('Deadlines two hours apart are not duplicates', () => {
  const canvas = assignment('Lab 4', '2026-12-07T04:59:00Z');
  const gradescope = assignment('Lab 4', '2026-12-07T02:59:00Z');
  expect(isDuplicateAssignment(gradescope, canvas)).toBe(false);
});

test('Small name differences with the same number are duplicates', () => {
  const due = '2026-12-07T04:59:00Z';
  for (const [canvas, gradescope] of [
    ['Lab 4', 'Lab4'],
    ['Lab 04', 'Lab 4'],
    ['Homework 3', 'Homework #3'],
  ]) {
    expect(
      isDuplicateAssignment(
        assignment(gradescope, due),
        assignment(canvas, due)
      )
    ).toBe(true);
  }
});

test('Same names with different numbers are not duplicates', () => {
  const due = '2026-12-07T04:59:00Z';
  for (const [canvas, gradescope] of [
    ['Homework 10', 'Homework 11'],
    ['Quiz 10', 'Quiz 11'],
    ['Problem Set 10', 'Problem Set 11'],
    ['Midterm Exam 1', 'Midterm Exam 2'],
    ['Project Milestone 1', 'Project Milestone 2'],
  ]) {
    expect(
      isDuplicateAssignment(
        assignment(gradescope, due),
        assignment(canvas, due)
      )
    ).toBe(false);
  }
});

test('Different names or courses are not duplicates', () => {
  const canvas = assignment('Lab 4', '2026-12-07T04:59:00Z');
  expect(
    isDuplicateAssignment(assignment('Lab 5', '2026-12-07T04:59:00Z'), canvas)
  ).toBe(false);
  expect(
    isDuplicateAssignment(
      assignment('Lab 4', '2026-12-07T04:59:00Z', '2'),
      canvas
    )
  ).toBe(false);
});
