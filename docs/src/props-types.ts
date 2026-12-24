/** Shape of props.json, written by scripts/props.ts. */
export type Prop = { name: string; type: string; required: boolean; default?: string; own: boolean };
export type Component = { name: string; props: Prop[]; extends: { label: string; href?: string }[] };
