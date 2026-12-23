import { Tabs, TabsContent, TabsList, TabsTrigger } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <Tabs defaultValue="a">
      <TabsList>
        <TabsTrigger value="a">Design</TabsTrigger>
        <TabsTrigger value="b">Motion</TabsTrigger>
      </TabsList>
      <TabsContent value="a">Color, type and position.</TabsContent>
      <TabsContent value="b">Page transition effects.</TabsContent>
    </Tabs>
  );
}
