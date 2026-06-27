export const mockUserProfile = {
  basicInfo: {
    name: "Veeru",
    age: 35,
    gender: "Male"
  },
  physicalInfo: {
    height: 175, // cm
    weight: 75 // kg
  },
  lifestyleInfo: {
    wakeUpTime: "06:00",
    sleepTime: "22:00",
    waterIntakeGoal: 3000, // ml
    exerciseFrequency: "3 times a week",
    occupation: "Software Engineer",
    stressLevel: "Moderate",
    screenTime: 8 // hours
  },
  healthInfo: {
    diabetes: false,
    bloodPressure: "Normal",
    smokingHabit: false,
    alcoholConsumption: "Occasional"
  },
  customFields: {
    dailyWalkingTime: 30, // minutes
    teaConsumption: 2 // cups
  }
};

export const mockHealthScores = {
  overallHealthScore: 84,
  sleepScore: 78,
  hydrationScore: 90,
  fitnessScore: 75,
  stressScore: 65,
  bmiScore: 80
};

export const mockDailyRoutine = [
  { id: 1, time: "06:00 AM", activity: "Wake Up & Drink Water", completed: true },
  { id: 2, time: "06:30 AM", activity: "Morning Walk (30 mins)", completed: true },
  { id: 3, time: "08:00 AM", activity: "Healthy Breakfast", completed: true },
  { id: 4, time: "09:00 AM", activity: "Start Work", completed: false },
  { id: 5, time: "01:00 PM", activity: "Lunch Break", completed: false },
  { id: 6, time: "05:30 PM", activity: "Exercise / Yoga", completed: false },
  { id: 7, time: "07:30 PM", activity: "Light Dinner", completed: false },
  { id: 8, time: "10:00 PM", activity: "Sleep", completed: false }
];

export const mockAIRecommendations = [
  { id: 1, type: "diabetes", text: "Your fasting sugar levels are stable. Continue your evening walks, but wear cushioned shoes for your knees." },
  { id: 2, type: "bp", text: "To help manage your High Blood Pressure, try substituting table salt with herbs in your dinner tonight." },
  { id: 3, type: "joints", text: "Avoid deep knee bends during your yoga routine today to protect your joints." }
];

export const mockMedications = [
  { id: 1, name: "Metformin (500mg)", time: "08:30 AM", instructions: "Take after breakfast", taken: true },
  { id: 2, name: "Amlodipine (5mg)", time: "08:30 AM", instructions: "Take after breakfast", taken: true },
  { id: 3, name: "Joint Supplement", time: "08:00 PM", instructions: "Take after dinner", taken: false }
];

export const mockWeeklyTrend = [
  { name: 'Mon', score: 78 },
  { name: 'Tue', score: 80 },
  { name: 'Wed', score: 82 },
  { name: 'Thu', score: 79 },
  { name: 'Fri', score: 84 },
  { name: 'Sat', score: 85 },
  { name: 'Sun', score: 84 },
];
