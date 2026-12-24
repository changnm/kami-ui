import { Tabs, TabsContent, TabsList, TabsTrigger, Textarea } from '@nmeowt/kami-ui';

export default function Demo() {
  return (
    <Tabs defaultValue="lyrics" className="w-full max-w-sm items-center">
      <TabsList>
        <TabsTrigger value="lyrics">Lyrics</TabsTrigger>
        <TabsTrigger value="style">Style</TabsTrigger>
      </TabsList>
      <TabsContent value="lyrics" className="w-full"><Textarea aria-label="Lyrics" defaultValue={'City lights are waking up\nCoffee steam and morning rain'} /></TabsContent>
      <TabsContent value="style" className="w-full"><Textarea aria-label="Style" defaultValue="Acoustic pop, warm female voice, 90 BPM" /></TabsContent>
    </Tabs>
  );
}
