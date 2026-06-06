export interface Scenario {
  id: string;
  title: string;
  subtitle: string;
  level: string; // e.g. "A1 Beginner", "B1 Intermediate", "C1 Advanced"
  duration: number; // in mins
  turnsCount: number;
  unlocked: boolean;
  minLevelToUnlock?: number;
  category: "Travel" | "Business" | "Social" | "Academic";
  imageUrl: string;
  about: string;
  sampleDialogue: DialogueTurn[];
  proTip?: {
    title: string;
    description: string;
  };
  alternative?: {
    expression: string;
    label: string;
  };
}

export interface DialogueTurn {
  id: string;
  speaker: "AI Waiter" | "You" | "Alternative Expression" | "AI Tutor Sophie" | "Sophie";
  text: string;
  translation: string;
  hasAudio?: boolean;
}

export interface VocabWord {
  id: string;
  word: string;
  phonetic: string;
  translation: string;
  status: "New" | "Review" | "Mastered";
  source: string; // e.g. "From AI Practice (May 20)"
  date: string;
  example: string;
  exampleTranslation?: string;
}

export interface ConversationTurn {
  id: string;
  sender: "ai" | "user";
  text: string;
  translation: string;
  audioUrl?: string;
  showTranslation?: boolean;
  spellingCorrection?: {
    wrong: string;
    correct: string;
    type: "spelling" | "grammar";
    message: string;
  };
}

export interface UserStats {
  streak: number;
  minutesCompleted: number;
  minutesGoal: number;
  overallScore: number;
  pronunciationScore: number;
  dailyGoalProgressPercent: number;
}
