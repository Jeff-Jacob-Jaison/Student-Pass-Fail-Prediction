export const FEATURE_SECTIONS = [
  {
    id: 'academic',
    title: 'Academic Performance',
    description: 'Prior scores, attendance, coursework, and exam context.',
    fields: [
      { name: 'previous_exam_score', label: 'Previous Exam Score', type: 'number', min: 30, max: 100, step: 0.5, defaultValue: 69.5 },
      { name: 'previous_gpa', label: 'Previous GPA', type: 'number', min: 1.0, max: 4.0, step: 0.05, defaultValue: 2.78 },
      { name: 'attendance_percentage', label: 'Attendance (%)', type: 'number', min: 45, max: 100, step: 0.5, defaultValue: 84.8 },
      { name: 'assignment_completion_rate', label: 'Assignment Completion (%)', type: 'number', min: 20, max: 100, step: 0.5, defaultValue: 69.6 },
      { name: 'class_participation', label: 'Class Participation', type: 'select', options: ['Low', 'Medium', 'High'], defaultValue: 'Medium' },
      { name: 'exam_difficulty', label: 'Exam Difficulty', type: 'select', options: ['Easy', 'Medium', 'Hard'], defaultValue: 'Medium' },
      { name: 'exam_preparation_days', label: 'Exam Preparation Days', type: 'number', min: 1, max: 30, step: 1, defaultValue: 16 },
    ],
  },
  {
    id: 'study',
    title: 'Study Habits',
    description: 'Daily study hours, methods, consistency, and resources.',
    fields: [
      { name: 'study_hours_per_day', label: 'Study Hours / Day', type: 'number', min: 0.5, max: 12, step: 0.1, defaultValue: 2.7 },
      { name: 'self_study_hours', label: 'Self-Study Hours / Day', type: 'number', min: 0.25, max: 10, step: 0.1, defaultValue: 1.8 },
      { name: 'online_learning_hours', label: 'Online Learning Hours', type: 'number', min: 0, max: 15, step: 0.1, defaultValue: 1.4 },
      { name: 'online_course_hours', label: 'Online Course Hours', type: 'number', min: 0, max: 20, step: 0.1, defaultValue: 2.1 },
      { name: 'practice_tests_completed', label: 'Practice Tests Completed', type: 'number', min: 0, max: 20, step: 1, defaultValue: 5 },
      { name: 'study_consistency', label: 'Study Consistency', type: 'select', options: ['Low', 'Medium', 'High'], defaultValue: 'Medium' },
      { name: 'study_environment', label: 'Study Environment', type: 'select', options: ['Noisy', 'Moderate', 'Quiet'], defaultValue: 'Quiet' },
      { name: 'study_method', label: 'Study Method', type: 'select', options: ['Flashcards', 'Group Study', 'Practice Tests', 'Self-Reading', 'Summarizing'], defaultValue: 'Practice Tests' },
      { name: 'revision_frequency', label: 'Revision Frequency', type: 'select', options: ['Rarely', 'Weekly', 'Daily'], defaultValue: 'Weekly' },
      { name: 'notes_quality', label: 'Notes Quality', type: 'select', options: ['Poor', 'Average', 'Excellent'], defaultValue: 'Average' },
      { name: 'private_tuition', label: 'Private Tuition', type: 'boolean', defaultValue: 0 },
    ],
  },
  {
    id: 'wellbeing',
    title: 'Wellbeing & Mindset',
    description: 'Sleep, physical activity, screen time, stress, and anxiety.',
    fields: [
      { name: 'sleep_hours', label: 'Sleep Hours / Night', type: 'number', min: 3, max: 11, step: 0.5, defaultValue: 7.0 },
      { name: 'sleep_quality', label: 'Sleep Quality', type: 'select', options: ['Poor', 'Fair', 'Good', 'Excellent'], defaultValue: 'Good' },
      { name: 'daily_screen_time', label: 'Daily Screen Time (hrs)', type: 'number', min: 1, max: 12, step: 0.1, defaultValue: 5.0 },
      { name: 'physical_activity_hours', label: 'Physical Activity (hrs)', type: 'number', min: 0, max: 12, step: 0.1, defaultValue: 1.7 },
      { name: 'break_frequency', label: 'Break Frequency', type: 'select', options: ['Rarely', 'Occasionally', 'Frequently'], defaultValue: 'Occasionally' },
      { name: 'stress_level', label: 'Stress Level (5–10)', type: 'number', min: 5, max: 10, step: 1, defaultValue: 7 },
      { name: 'motivation_level', label: 'Motivation Level', type: 'select', options: ['Low', 'Medium', 'High'], defaultValue: 'Medium' },
      { name: 'exam_anxiety_level', label: 'Exam Anxiety Level (1–10)', type: 'number', min: 1, max: 10, step: 0.5, defaultValue: 6.0 },
    ],
  },
  {
    id: 'demographics',
    title: 'Demographics & Access',
    description: 'Student background, school context, and digital access.',
    fields: [
      { name: 'age', label: 'Age', type: 'number', min: 14, max: 20, step: 1, defaultValue: 17 },
      { name: 'gender', label: 'Gender', type: 'select', options: ['Female', 'Male', 'Other'], defaultValue: 'Female' },
      { name: 'education_level', label: 'Education Level', type: 'select', options: ['High School', 'Undergraduate'], defaultValue: 'High School' },
      { name: 'school_type', label: 'School Type', type: 'select', options: ['Public', 'Private', 'Charter'], defaultValue: 'Public' },
      { name: 'family_income', label: 'Family Income', type: 'select', options: ['Low', 'Lower-Middle', 'Middle', 'Upper-Middle', 'High'], defaultValue: 'Middle' },
      { name: 'parent_education', label: 'Parent Education', type: 'select', options: ['High School', 'Associate', 'Bachelor', 'Master', 'Doctorate'], defaultValue: 'Bachelor' },
      { name: 'urban_rural', label: 'Location', type: 'select', options: ['Rural', 'Suburban', 'Urban'], defaultValue: 'Suburban' },
      { name: 'internet_access', label: 'Internet Access', type: 'boolean', defaultValue: 1 },
      { name: 'device_availability', label: 'Device Availability', type: 'select', options: ['Shared', 'Dedicated'], defaultValue: 'Dedicated' },
      { name: 'educational_app_usage', label: 'Educational App Usage', type: 'select', options: ['Low', 'Moderate', 'High'], defaultValue: 'Moderate' },
    ],
  },
];

export function getDefaultFormValues() {
  const values = {};
  for (const section of FEATURE_SECTIONS) {
    for (const field of section.fields) {
      values[field.name] = field.defaultValue;
    }
  }
  return values;
}

export const PRESETS = {
  strong: {
    label: 'Strong Student',
    values: {
      previous_exam_score: 88,
      previous_gpa: 3.7,
      attendance_percentage: 95,
      assignment_completion_rate: 92,
      class_participation: 'High',
      exam_difficulty: 'Medium',
      exam_preparation_days: 24,
      study_hours_per_day: 4.5,
      self_study_hours: 3.0,
      practice_tests_completed: 12,
      study_consistency: 'High',
      revision_frequency: 'Daily',
      notes_quality: 'Excellent',
      sleep_hours: 8.0,
      sleep_quality: 'Good',
      stress_level: 5,
      motivation_level: 'High',
      exam_anxiety_level: 4.0,
    },
  },
  average: {
    label: 'Average Student',
    values: {},
  },
  atRisk: {
    label: 'At-Risk Student',
    values: {
      previous_exam_score: 46,
      previous_gpa: 1.8,
      attendance_percentage: 62,
      assignment_completion_rate: 42,
      class_participation: 'Low',
      exam_difficulty: 'Hard',
      exam_preparation_days: 5,
      study_hours_per_day: 1.0,
      self_study_hours: 0.5,
      practice_tests_completed: 1,
      study_consistency: 'Low',
      revision_frequency: 'Rarely',
      notes_quality: 'Poor',
      sleep_hours: 5.0,
      sleep_quality: 'Poor',
      stress_level: 10,
      motivation_level: 'Low',
      exam_anxiety_level: 9.5,
      daily_screen_time: 9.0,
    },
  },
};
