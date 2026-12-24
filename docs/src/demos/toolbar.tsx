import { Toolbar, ToolbarButton, ToolbarSeparator } from '@nmeowt/kami-ui';
import { ChartColumn, Image, Redo2, Shapes, Type, Undo2 } from 'lucide-react';

export default function Demo() {
  return (
    <Toolbar ariaLabel="Slide tools">
      <ToolbarButton label="Undo" shortcut="Ctrl+Z" icon={<Undo2 />} />
      <ToolbarButton label="Redo" icon={<Redo2 />} disabled />
      <ToolbarSeparator />
      <ToolbarButton showLabel label="Text" icon={<Type />} />
      <ToolbarButton label="Image" icon={<Image />} />
      <ToolbarButton label="Shape" icon={<Shapes />} />
      <ToolbarButton label="Chart" icon={<ChartColumn />} />
    </Toolbar>
  );
}
