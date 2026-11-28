# Checklist for Canvas

Chrome extension that adds a to-do sidebar with course progress rings to the Canvas dashboard

Fork of [Tasks for Canvas](https://github.com/UseBetterCanvas/canvas-task-extension) by Jeffrey Cheng

## Install

1. Build it with [Node.js](https://nodejs.org/) 16 or newer:

   ```
   npm install
   npm run build
   ```

2. Turn on Developer mode in `chrome://extensions`
3. Click Load unpacked and select the `build` folder

## Setup

1. Reload the Canvas Dashboard
2. Open settings from the sidebar's gear or the extension's popup

## Notes

- The sidebar shows on the Dashboard in Card View and Recent Activity
- Ring colors follow the dashboard card colors
- The chart only shows courses with assignments unless "Only show rings for courses with active assignments" is off
- Dashboard courses are the starred ones in Courses → All Courses
- Unfinished lists dashboard assignments that are unsubmitted and ungraded or graded 0
- Custom tasks are saved in Canvas as planner notes
- Gradescope assignments sync per course after clicking "Sync with Checklist for Canvas" on the course's Gradescope page, and update on each Gradescope visit

## License

MIT

Built from [Chrome Extension Boilerplate with React 17 and Webpack 5](https://github.com/lxieyang/chrome-extension-boilerplate-react)
