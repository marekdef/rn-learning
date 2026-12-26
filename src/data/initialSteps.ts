import { LearningStep } from '../types/learning';

export const INITIAL_STEPS: LearningStep[] = [
  {
    id: 'step-1',
    number: 1,
    title: 'Project Setup & Fast Refresh',
    description:
      'Expo SDK 58, Metro bundler, and running on Android Emulator & iOS Simulator.',
    status: 'done',
  },
  {
    id: 'step-2',
    number: 2,
    title: 'Core UI, Styling & Flexbox',
    description:
      'View, Text, ScrollView, Pressable, StyleSheet, and safe-area insets.',
    status: 'done',
  },
  {
    id: 'step-3',
    number: 3,
    title: 'Components, Props, State & Effects',
    description:
      'Extracting reusable components, TypeScript props, useState, and useEffect.',
    status: 'active',
  },
  {
    id: 'step-4',
    number: 4,
    title: 'Lists & User Input',
    description: 'FlatList virtualization, TextInput forms, and keyboard handling.',
    status: 'next',
  },
  {
    id: 'step-5',
    number: 5,
    title: 'Navigation',
    description: 'Stack and Tab navigators with typed route parameters.',
    status: 'next',
  },
  {
    id: 'step-6',
    number: 6,
    title: 'Async Data, Networking & Persistence',
    description: 'Fetching APIs, loading/error states, and local storage.',
    status: 'next',
  },
  {
    id: 'step-7',
    number: 7,
    title: 'Platform Code & Native Builds',
    description: 'Platform-specific files, prebuild (android/ & ios/), and New Architecture.',
    status: 'next',
  },
  {
    id: 'step-8',
    number: 8,
    title: 'Testing, Linting & Release Basics',
    description: 'Component tests, ESLint/TypeScript checks, and release workflows.',
    status: 'next',
  },
];
