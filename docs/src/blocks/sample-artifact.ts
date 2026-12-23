// Sample artifact for the demos. In a real app the model returns this content.
export const LANDING_HTML = `<!doctype html>
<meta charset="utf-8">
<style>
  body { margin: 0; font-family: system-ui, sans-serif; color: #1f1a17; background: #fff8f3; text-align: center; }
  main { max-width: 520px; margin: 0 auto; padding: 56px 24px; }
  h1 { font-size: 34px; line-height: 1.2; margin: 0 0 12px; }
  p { color: #6b5f58; }
  button { margin-top: 20px; border: 0; border-radius: 999px; padding: 12px 28px; background: #ff5d22; color: #fff; font-weight: 600; cursor: pointer; }
  ul { display: flex; gap: 12px; justify-content: center; list-style: none; padding: 0; margin-top: 40px; }
  li { background: #fff; border-radius: 16px; padding: 16px; box-shadow: 0 6px 20px #0000000d; }
</style>
<main>
  <h1>A 30-second video from one sentence</h1>
  <p>Type an idea, get a video with visuals, music and voiceover.</p>
  <button onclick="this.textContent = 'Signed up!'">Try it</button>
  <ul><li>Fast</li><li>Easy to edit</li><li>1080p export</li></ul>
</main>`;
