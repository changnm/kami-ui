import { Button, Field, FieldDescription, FieldGroup, FieldLabel, Input, Label, Separator, Switch, Tabs, TabsContent, TabsList, TabsTrigger, toast } from '@nmeowt/kami-ui';

export default function Settings() {
  return (
    <div className="mx-auto max-w-xl px-4 py-8">
      <h3 className="mb-4 text-xl font-semibold">Settings</h3>
      <Tabs defaultValue="profile">
        <TabsList><TabsTrigger value="profile">Profile</TabsTrigger><TabsTrigger value="notify">Notifications</TabsTrigger></TabsList>
        <TabsContent value="profile" className="pt-4">
          <FieldGroup>
            <Field><FieldLabel htmlFor="st-name">Display name</FieldLabel><Input id="st-name" defaultValue="Alex Nguyen" /><FieldDescription>Others will see this name.</FieldDescription></Field>
            <Button className="self-start" onClick={() => toast.success('Saved')}>Save changes</Button>
          </FieldGroup>
        </TabsContent>
        <TabsContent value="notify" className="flex flex-col gap-4 pt-4">
          <Label className="justify-between">Email me when processing finishes<Switch defaultChecked /></Label>
          <Separator />
          <Label className="justify-between">Product news<Switch /></Label>
        </TabsContent>
      </Tabs>
    </div>
  );
}
