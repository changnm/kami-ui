import { Badge, DataTable } from '@nmeowt/kami-ui';

const ROWS = [
  ['Tết campaign teaser', 'Video', 160], ['Q4 sales review', 'Slide', 45], ['Coffee shop jingle', 'Music', 30],
  ['Onboarding deck', 'Slide', 60], ['Product unboxing', 'Video', 220], ['Lo-fi study loop', 'Music', 25],
  ['Investor update', 'Slide', 55], ['Summer sale reel', 'Video', 140],
].map(([title, kind, points], i) => ({ id: String(i), title: title as string, kind: kind as string, points: points as number }));

export default function Demo() {
  return (
    <DataTable
      rows={ROWS}
      rowKey={(r) => r.id}
      pageSize={5}
      searchable
      columns={[
        { key: 'title', title: 'Project', sortable: true },
        { key: 'kind', title: 'Type', render: (r) => <Badge variant="secondary">{r.kind}</Badge> },
        { key: 'points', title: 'Points', sortable: true },
      ]}
    />
  );
}
