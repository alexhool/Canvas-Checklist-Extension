# Checklist for Canvas

Chrome extension that adds a to-do sidebar with course progress rings to Canvas

## Install

1. Download the `.zip` from [Releases](https://github.com/alexhool/Canvas-Checklist-Extension/releases/latest) and unzip it
2. Turn on Developer mode in `chrome://extensions`
3. Click Load unpacked and select the unzipped folder

## Setup

1. Reload Canvas
2. Open settings from the sidebar's gear or the extension's popup

## Notes

- The sidebar shows on the Dashboard (Card View, Recent Activity and List View) and on course pages
- A course page only shows that course
- Ring colors follow the dashboard card colors
- The chart only shows courses with assignments unless "Only show rings for courses with active assignments" is off
- Dashboard courses are the starred ones in Courses → All Courses
- Unfinished lists dashboard assignments that are unsubmitted and ungraded or graded 0
- Custom tasks are saved in Canvas as planner notes
- Gradescope assignments sync per course after clicking "Sync with Checklist for Canvas" on the course's Gradescope page, and update on each Gradescope visit

## License

MIT

Based on [Tasks for Canvas](https://github.com/UseBetterCanvas/canvas-task-extension) by Jeffrey Cheng
