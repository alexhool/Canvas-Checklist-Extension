// Types for the lazily injected date picker styles
declare module 'react-day-picker/dist/style.css' {
  const styles: {
    use: () => void;
    unuse: () => void;
  };
  export default styles;
}
