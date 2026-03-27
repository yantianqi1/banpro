import { prompts } from '@/data/prompts';
import { PromptDetailClient } from './PromptDetailClient';

// Generate static pages for all prompts
export async function generateStaticParams() {
  return prompts.map((prompt) => ({
    id: prompt.case_number.toString(),
  }));
}

export default async function PromptDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const promptId = parseInt(id);
  const prompt = prompts.find(p => p.case_number === promptId);

  return <PromptDetailClient prompt={prompt} />;
}
