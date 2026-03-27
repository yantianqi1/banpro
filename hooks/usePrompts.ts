import { useMemo } from 'react';
import { prompts } from '@/data/prompts';
import type { Prompt } from '@/types/prompt';

export function usePrompts(searchQuery: string): Prompt[] {
  return useMemo(() => {
    if (!searchQuery.trim()) {
      return prompts;
    }

    const query = searchQuery.toLowerCase();
    return prompts.filter(p =>
      p.title.toLowerCase().includes(query) ||
      p.prompt.toLowerCase().includes(query) ||
      p.contributor.toLowerCase().includes(query) ||
      p.description?.toLowerCase().includes(query)
    );
  }, [searchQuery]);
}
