import React from 'react';
import isDarkMode from '../utils/isDarkMode';
import { CourseStoreInterface } from '../hooks/useCourseStore';
import { OptionsInterface } from '../hooks/useOptions';
import { LMSConfig } from '../types/config';

export const DarkContext = React.createContext(isDarkMode());
export const CourseStoreContext = React.createContext<CourseStoreInterface>(
  {} as CourseStoreInterface
);
export const OptionsContext = React.createContext<OptionsInterface>(
  {} as OptionsInterface
);
export const LMSContext = React.createContext<LMSConfig>({} as LMSConfig);
