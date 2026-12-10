'use client';

import { AiAssist } from '@chirag127/ai-settings';
import { AI_THIRD_PARTY_NOTICE } from '@chirag127/oz-ai';
import { SparklesIcon } from 'lucide-react';
import { useId, useState } from 'react';
import { Label, Textarea } from '@/components/ui/fields';
import { getAiClient } from '@/lib/ai';

interface AiPanelProps {
  /** Heading shown above the prompt box. */
  readonly title: string;
  /** System instruction sent to the AI chain. */
  readonly instruction: string;
  /** Placeholder for the prompt box. */
  readonly placeholder: string;
  /** Button label. */
  readonly label: string;
  /** Called with the final (or streaming) AI text so the tool can fill its own editable field. */
  readonly onResult?: (text: string) => void;
  /** Initial prompt text. */
  readonly initial?: string;
}

/**
 * Optional AI helper: a prompt box plus the shared <AiAssist> button from @chirag127/ai-settings.
 * Nothing is sent until the user clicks and accepts the once-per-device consent. No ads render near it.
 */
export function AiPanel({ title, instruction, placeholder, label, onResult, initial = '' }: AiPanelProps) {
  const id = useId();
  const [prompt, setPrompt] = useState(initial);
  const [answer, setAnswer] = useState('');

  return (
    <div className="space-y-2 rounded-lg border border-dashed p-4" data-testid="ai-panel">
      <div className="flex items-center gap-2">
        <SparklesIcon className="size-4 text-muted-foreground" aria-hidden="true" />
        <p className="text-sm font-medium">{title}</p>
      </div>
      <Label htmlFor={`${id}-prompt`} className="sr-only">
        {title}
      </Label>
      <Textarea
        id={`${id}-prompt`}
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        rows={3}
        className="font-sans"
        placeholder={placeholder}
      />
      <div className="flex flex-wrap items-center gap-2">
        <AiAssist
          client={getAiClient()}
          instruction={instruction}
          value={prompt}
          label={label}
          disabled={!prompt.trim()}
          onFill={(text) => {
            setAnswer(text);
            onResult?.(text);
          }}
        />
        <a
          href="https://oriz.in/settings/"
          className="text-xs text-muted-foreground underline hover:text-foreground"
        >
          AI settings
        </a>
      </div>
      {answer && !onResult && (
        <Textarea
          aria-label={`${title} answer`}
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          rows={6}
        />
      )}
      <p className="text-xs text-muted-foreground">{AI_THIRD_PARTY_NOTICE}</p>
    </div>
  );
}
