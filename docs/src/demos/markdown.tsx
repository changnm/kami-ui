import { Markdown } from '@nmeowt/kami-ui/markdown';

const TEXT = `### Plan
- **Scene 1:** opening
- **Scene 2:** product

| Scene | Duration |
| --- | --- |
| 1 | 5s |

\`\`\`ts
const total = 30
\`\`\``;

export default function Demo() {
  return <Markdown className="w-full max-w-md">{TEXT}</Markdown>;
}
