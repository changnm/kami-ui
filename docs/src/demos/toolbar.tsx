import { Toolbar, ToolbarButton, ToolbarSeparator } from '@nmeowt/kami-ui';
import { Redo2, Type, Undo2 } from 'lucide-react';

export default function Demo() {
  return (
    <Toolbar ariaLabel="Tools">
      <ToolbarButton label="Undo" shortcut="Ctrl+Z" icon={<Undo2 />} />
      <ToolbarButton label="Redo" icon={<Redo2 />} disabled />
      <ToolbarSeparator />
      <ToolbarButton showLabel label="Text" icon={<Type />} />
    </Toolbar>
  );
}
