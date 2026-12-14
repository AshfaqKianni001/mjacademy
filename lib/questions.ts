import fs from "fs";
import path from "path";
import type { QuestionItem } from "@/data/testSeries";

export function loadQuestionsForTopic(topicSlug: string): QuestionItem[] {
  const filePath = path.join(
    process.cwd(),
    "data",
    "questions",
    `${topicSlug}.json`
  );
  if (!fs.existsSync(filePath)) {
    return [];
  }
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as QuestionItem[];
  } catch {
    return [];
  }
}

export function getTopicQuestionCount(topicSlug: string): number {
  return loadQuestionsForTopic(topicSlug).length;
}

