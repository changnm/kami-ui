import { Badge, DataTable } from '@nmeowt/kami-ui';

const ROWS = ['Alice', 'Ben', 'Chloe', 'David', 'Emma', 'Frank', 'Grace', 'Henry', 'Ivy'].map((name, i) => ({ id: String(i), name, plan: i % 3 ? 'Basic' : 'Standard', usage: (i * 137) % 900 }));

export default function Demo() {
  return (
    <DataTable
      rows={ROWS}
      rowKey={(r) => r.id}
      pageSize={4}
      searchable
      columns={[
        { key: 'name', title: 'Name', sortable: true },
        { key: 'plan', title: 'Plan', render: (r) => <Badge variant="secondary">{r.plan}</Badge> },
        { key: 'usage', title: 'Usage', sortable: true },
      ]}
    />
  );
}
