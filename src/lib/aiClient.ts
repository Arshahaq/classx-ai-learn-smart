import { supabase } from "@/integrations/supabase/client";

export interface GenerateResult {
  summary: string;
  keyPoints: string[];
  importantQuestions: string[];
}

export async function generateStudyMaterial(args: {
  content: string;
  title: string;
  subject: string;
  kind: "lecture" | "notes";
}): Promise<GenerateResult> {
  const { data, error } = await supabase.functions.invoke("ai-generate", { body: args });
  if (error) throw new Error(error.message);
  if ((data as any)?.error) throw new Error((data as any).error);
  return data as GenerateResult;
}

export const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`;
