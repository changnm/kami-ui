import type { Locale } from '@nmeowt/kami-ui';

export type Block = { prompt: string } | { h: string } | { p: string } | { list: string[] } | { lang: string; code: string };
export type Guide = { id: string; title: string; blocks: Block[] };

const en: Guide[] = [
  {
    id: 'getting-started', title: 'Getting started',
    blocks: [
      { prompt: 'Set up @nmeowt/kami-ui in this app: install it, load its CSS and wrap the app in KamiProvider.' },
      { p: 'Kami UI is the shared React component library for KamiMind products, with the Kami theme and look. It requires React 19 and a bundler such as Vite or Next.js.' },
      { h: 'Foundation: Base UI' },
      { p: 'Kami UI components are built on Base UI (@base-ui/react), which handles keyboard, focus, overlays and screen readers. A few specialised parts use their own libraries: Calendar (react-day-picker), Command (cmdk), Carousel (embla), Chart (recharts), Toast (sonner). New components should use Base UI primitives; do not add Radix.' },
      { h: '1. Install' },
      { p: 'Before publishing, link it locally as described in "Local development". After publishing:' },
      { lang: 'bash', code: 'bun add @nmeowt/kami-ui' },
      { h: '2. Load the CSS' },
      { p: 'Pick exactly one of two options. Apps using Tailwind v4:' },
      { lang: 'css', code: '@import "tailwindcss";\n@import "@nmeowt/kami-ui/theme.css";\n@import "@nmeowt/kami-ui/fonts.css"; /* Be Vietnam Pro, drop it if the app has its own font */' },
      { p: 'Apps without Tailwind, or still on Tailwind v3:' },
      { lang: 'css', code: '@import "@nmeowt/kami-ui/styles.css"; /* prebuilt, includes a CSS reset */\n@import "@nmeowt/kami-ui/fonts.css";' },
      { h: '3. Wrap the app' },
      { lang: 'tsx', code: `import { Button, KamiProvider, toast } from '@nmeowt/kami-ui';

export function Root() {
  return (
    <KamiProvider>
      <Button onClick={() => toast('Saved')}>Save</Button>
    </KamiProvider>
  );
}` },
      { p: 'Built-in component text is English by default. Pass locale="vi" to KamiProvider for Vietnamese.' },
      { p: 'KamiProvider sets up tooltips and toasts. Add this CSS so popups always sit above the app content:' },
      { lang: 'css', code: '#root { isolation: isolate; }' },
      { h: 'Note for existing apps' },
      { p: 'Kami CSS sets the font, a 14px font size and the background color on body. It all lives in @layer base, so regular app CSS (outside any layer) wins. styles.css also resets margins, headings and lists, so review the UI when adding it to an older app.' },
    ],
  },
  {
    id: 'local-dev', title: 'Local development',
    blocks: [
      { prompt: 'Link my local ../kami-ui folder into this app so component edits show up immediately, with the Vite dedupe and fs.allow settings.' },
      { p: 'There are two ways to try the library in a real app before publishing. The examples assume two sibling folders: kami-ui and kami-slides.' },
      { h: 'Link: while editing the library' },
      { p: 'The app points straight at the kami-ui folder, so component edits show up immediately.' },
      { lang: 'bash', code: '# terminal 1, in kami-ui\nbun link          # register the package, only once\nbun run watch\n\n# terminal 2, in kami-slides\nbun link @nmeowt/kami-ui\nbun run dev' },
      { p: 'With Vite the app needs two settings. Without dedupe you may get two copies of React and an "Invalid hook call" error. Without fs.allow the fonts are blocked.' },
      { lang: 'ts', code: `import { defineConfig, searchForWorkspaceRoot } from 'vite';

export default defineConfig({
  resolve: { dedupe: ['react', 'react-dom'] },
  server: { fs: { allow: [searchForWorkspaceRoot(process.cwd()), '../kami-ui'] } },
});` },
      { h: 'Pack: check before publishing' },
      { p: 'Build the exact file npm would publish and install it. This catches missing files or wrong exports that linking hides.' },
      { lang: 'bash', code: '# in kami-ui, creates nmeowt-kami-ui-0.5.0.tgz\nbun pm pack\n\n# in kami-slides\nbun add ../kami-ui/nmeowt-kami-ui-0.5.0.tgz' },
      { p: 'Bump the version each time you pack again, because the package manager may use a cached copy.' },
      { h: 'Switch to the published version' },
      { lang: 'bash', code: 'bun add @nmeowt/kami-ui@latest' },
      { p: 'No app code changes, because the import names stay the same.' },
    ],
  },
  {
    id: 'theme', title: 'Theme',
    blocks: [
      { prompt: "Theme Kami UI with my brand color [#7048e8] by setting --brand; don't override component styles." },
      { p: 'Components are the same in every app. Apps differ only in theme variables. The default is the KamiMind look. To change the color, add one variable to the app CSS after the Kami UI import:' },
      { lang: 'css', code: ':root { --brand: #7048e8; }' },
      { p: '--primary, --primary-foreground, --primary-soft, --ring, --sidebar-primary and the --chart-1…5 scale are all derived from the brand color, for light and dark.' },
      { h: 'Other settings' },
      { lang: 'css', code: ':root {\n  --brand: #3d5afe;                 /* primary, ring, charts, sidebar */\n  --primary-image: linear-gradient(105deg, #38c8ff, #3d5afe);  /* primary buttons */\n  --primary-hover-filter: brightness(1.1);\n  --primary-foreground: #fff;       /* text on primary, if the automatic one is wrong */\n  --radius: 1.25rem;                /* cards and panels */\n  --control-radius: 0.5rem;         /* buttons, inputs, tabs (pills by default) */\n  --kami-font: "Inter", system-ui, sans-serif;\n  --tint-strength: 6%;              /* needs <html data-tint> */\n}' },
      { p: 'All are optional. For a per-user theme, pass the same settings from code; applyTheme() does the same outside KamiProvider. Use CSS for values fixed per app, to avoid a flash on load.' },
      { lang: 'tsx', code: `import { KamiProvider } from '@nmeowt/kami-ui';

<KamiProvider theme={{ brand: user.color, controlRadius: '0.5rem', tint: 6 }}>
  <App />
</KamiProvider>` },
      { p: 'tint uses color-mix(), which DOM capture tools such as html2canvas cannot read, so it is off by default.' },
      { h: 'Changing other colors' },
      { p: 'Tokens such as --background, --card, --muted and --border can be overridden. Write light-dark(light, dark), because a single value applies to both themes:' },
      { lang: 'css', code: ':root {\n  --background: light-dark(#f4f6fc, #050813);\n  --card: light-dark(#ffffff, #121628);\n}' },
      { p: 'Dark mode is enabled with the .dark class or data-theme="dark". The theme uses light-dark() and oklch(from …), which need Chrome 123, Safari 18, Firefox 128 or newer.' },
      { h: 'Dark mode' },
      { lang: 'tsx', code: `import { Switch, useTheme } from '@nmeowt/kami-ui';

export function ThemeSwitch() {
  const [theme, setTheme] = useTheme();
  return <Switch aria-label="Dark mode" checked={theme === 'dark'} onCheckedChange={(on) => setTheme(on ? 'dark' : 'light')} />;
}` },
      { p: 'The choice is stored in localStorage under kami-theme. Put this in head to avoid a color flash on load:' },
      { lang: 'html', code: `<script>
  try {
    if (localStorage.getItem('kami-theme') === 'dark') document.documentElement.classList.add('dark');
  } catch {}
</script>` },
      { h: 'Using tokens in the app' },
      { p: 'Tailwind apps get classes such as bg-primary, bg-card, text-muted-foreground and border-border. Other apps use the variables directly, for example var(--card).' },
    ],
  },
  {
    id: 'optional-deps', title: 'Optional dependencies',
    blocks: [
      { prompt: 'I want to use Kami UI [Chart] in this app: install the optional package it needs and import it from its subpath.' },
      { p: 'These components are not in the @nmeowt/kami-ui entry point. Import them from a subpath and install the extra library:' },
      { list: ['@nmeowt/kami-ui/calendar: react-day-picker, date-fns', '@nmeowt/kami-ui/carousel: embla-carousel-react', '@nmeowt/kami-ui/chart: recharts', '@nmeowt/kami-ui/command: cmdk', '@nmeowt/kami-ui/date-range-picker: react-day-picker, date-fns', '@nmeowt/kami-ui/image-crop: react-easy-crop', '@nmeowt/kami-ui/markdown: react-markdown, remark-gfm', '@nmeowt/kami-ui/rich-text-editor: @tiptap/react, @tiptap/starter-kit, @tiptap/extensions, @tiptap/pm'] },
    ],
  },
  {
    id: 'publish', title: 'Publish',
    blocks: [
      { prompt: 'Release a new version of @nmeowt/kami-ui: bump the version, update CHANGELOG.md, dry-run, and ask me before publishing.' },
      { p: 'The package is published to npm as @nmeowt/kami-ui: public, MIT licensed. Anyone can download and read the published code.' },
      { h: 'npm' },
      { lang: 'bash', code: 'npm login\nbun publish --dry-run   # preview the file list without uploading\nbun publish' },
      { h: 'Every release' },
      { list: [
        'Bump the version in package.json and record changes in CHANGELOG.md.',
        'Run bun publish. Typecheck and build run automatically before packing.',
      ] },
      { h: 'Choosing the version' },
      { list: ['patch: bug fixes, no usage change', 'minor: new components or props', 'major: renames, removed props, behaviour changes. While on 0.x, use minor'] },
    ],
  },
];

const vi: Guide[] = [
  {
    id: 'getting-started', title: 'Bắt đầu',
    blocks: [
      { prompt: 'Cài @nmeowt/kami-ui vào app này: cài gói, nạp CSS và bọc app bằng KamiProvider.' },
      { p: 'Kami UI là thư viện component React dùng chung cho các sản phẩm KamiMind: theme và kiểu dáng Kami. Cần React 19 và một bundler như Vite hoặc Next.js.' },
      { h: 'Nền: Base UI' },
      { p: 'Component của Kami UI dựng trên Base UI (@base-ui/react): bàn phím, focus, lớp nổi và trình đọc màn hình do Base UI lo. Một số phần chuyên biệt dùng thư viện riêng: Calendar (react-day-picker), Command (cmdk), Carousel (embla), Chart (recharts), Toast (sonner). Khi viết component mới, dùng primitive của Base UI, không thêm Radix.' },
      { h: '1. Cài đặt' },
      { p: 'Trước khi publish, link từ máy theo trang "Dùng local". Sau khi publish:' },
      { lang: 'bash', code: 'bun add @nmeowt/kami-ui' },
      { h: '2. Nạp CSS' },
      { p: 'Chọn đúng một trong hai cách. App dùng Tailwind v4:' },
      { lang: 'css', code: '@import "tailwindcss";\n@import "@nmeowt/kami-ui/theme.css";\n@import "@nmeowt/kami-ui/fonts.css"; /* Be Vietnam Pro, bỏ nếu app tự có font */' },
      { p: 'App không dùng Tailwind, hoặc còn ở Tailwind v3:' },
      { lang: 'css', code: '@import "@nmeowt/kami-ui/styles.css"; /* đã build sẵn, có kèm CSS reset */\n@import "@nmeowt/kami-ui/fonts.css";' },
      { h: '3. Bọc app' },
      { lang: 'tsx', code: `import { Button, KamiProvider, toast } from '@nmeowt/kami-ui';

export function Root() {
  return (
    <KamiProvider locale="vi">
      <Button onClick={() => toast('Đã lưu')}>Lưu</Button>
    </KamiProvider>
  );
}` },
      { p: 'Chữ có sẵn trong component mặc định là tiếng Anh. Truyền locale="vi" cho KamiProvider để dùng tiếng Việt.' },
      { p: 'KamiProvider lo tooltip và toast. Thêm dòng CSS sau để popup luôn nằm trên nội dung app:' },
      { lang: 'css', code: '#root { isolation: isolate; }' },
      { h: 'Lưu ý với app đang chạy' },
      { p: 'CSS của Kami đặt font, cỡ chữ 14px và màu nền cho body. Tất cả nằm trong @layer base, nên CSS thường của app (không nằm trong layer) sẽ thắng. Riêng styles.css còn reset margin, heading và list, nên cần xem lại giao diện khi thêm vào app cũ.' },
    ],
  },
  {
    id: 'local-dev', title: 'Dùng local',
    blocks: [
      { prompt: 'Link thư mục ../kami-ui vào app này để sửa component là thấy ngay, kèm cấu hình dedupe và fs.allow của Vite.' },
      { p: 'Có hai cách thử thư viện trong app thật trước khi publish. Ví dụ dưới đây giả định hai thư mục nằm cạnh nhau: kami-ui và kami-slides.' },
      { h: 'Link: khi đang sửa thư viện' },
      { p: 'App trỏ thẳng vào thư mục kami-ui. Sửa component là app cập nhật ngay.' },
      { lang: 'bash', code: '# cửa sổ 1, trong kami-ui\nbun link          # đăng ký gói, chỉ cần một lần\nbun run watch\n\n# cửa sổ 2, trong kami-slides\nbun link @nmeowt/kami-ui\nbun run dev' },
      { p: 'Với Vite, app cần hai thiết lập. Thiếu dedupe thì có thể có hai bản React và gặp lỗi "Invalid hook call". Thiếu fs.allow thì font bị chặn.' },
      { lang: 'ts', code: `import { defineConfig, searchForWorkspaceRoot } from 'vite';

export default defineConfig({
  resolve: { dedupe: ['react', 'react-dom'] },
  server: { fs: { allow: [searchForWorkspaceRoot(process.cwd()), '../kami-ui'] } },
});` },
      { h: 'Pack: kiểm tra trước khi publish' },
      { p: 'Tạo đúng file mà npm sẽ phát hành rồi cài file đó. Cách này bắt được lỗi thiếu file hay sai exports mà link không thấy.' },
      { lang: 'bash', code: '# trong kami-ui, tạo nmeowt-kami-ui-0.5.0.tgz\nbun pm pack\n\n# trong kami-slides\nbun add ../kami-ui/nmeowt-kami-ui-0.5.0.tgz' },
      { p: 'Mỗi lần pack lại nên tăng version, vì trình quản lý gói có thể dùng bản đã cache.' },
      { h: 'Chuyển sang bản đã publish' },
      { lang: 'bash', code: 'bun add @nmeowt/kami-ui@latest' },
      { p: 'Code trong app không phải đổi gì, vì tên import giữ nguyên.' },
    ],
  },
  {
    id: 'theme', title: 'Theme',
    blocks: [
      { prompt: 'Đổi theme Kami UI theo màu thương hiệu [#7048e8] bằng biến --brand, không ghi đè style của component.' },
      { p: 'Component giống nhau ở mọi app. App chỉ khác nhau ở biến theme. Mặc định là giao diện KamiMind. Muốn đổi màu, thêm một biến trong CSS của app, sau dòng import Kami UI:' },
      { lang: 'css', code: ':root { --brand: #7048e8; }' },
      { p: '--primary, --primary-foreground, --primary-soft, --ring, --sidebar-primary và dải --chart-1…5 đều tự tính từ brand, cho cả sáng và tối.' },
      { h: 'Các tùy chỉnh khác' },
      { lang: 'css', code: ':root {\n  --brand: #3d5afe;                 /* primary, ring, charts, sidebar */\n  --primary-image: linear-gradient(105deg, #38c8ff, #3d5afe);  /* primary buttons */\n  --primary-hover-filter: brightness(1.1);\n  --primary-foreground: #fff;       /* text on primary, if the automatic one is wrong */\n  --radius: 1.25rem;                /* cards and panels */\n  --control-radius: 0.5rem;         /* buttons, inputs, tabs (pills by default) */\n  --kami-font: "Inter", system-ui, sans-serif;\n  --tint-strength: 6%;              /* needs <html data-tint> */\n}' },
      { p: 'Biến nào cũng tùy chọn. Muốn mỗi người dùng một giao diện thì truyền từ code; ngoài KamiProvider dùng applyTheme(). Giá trị cố định của app nên đặt trong CSS để không nháy khi tải trang.' },
      { lang: 'tsx', code: `import { KamiProvider } from '@nmeowt/kami-ui';

<KamiProvider theme={{ brand: user.color, controlRadius: '0.5rem', tint: 6 }}>
  <App />
</KamiProvider>` },
      { p: 'tint dùng color-mix(), công cụ chụp DOM như html2canvas không đọc được, nên mặc định tắt.' },
      { h: 'Đổi thêm màu khác' },
      { p: 'Tên token gồm (--background, --card, --muted, --border…) và ghi đè được. Viết light-dark(sáng, tối), vì một giá trị đơn sẽ áp cho cả hai giao diện:' },
      { lang: 'css', code: ':root {\n  --background: light-dark(#f4f6fc, #050813);\n  --card: light-dark(#ffffff, #121628);\n}' },
      { p: 'Giao diện tối bật bằng class .dark hoặc data-theme="dark". Theme dùng light-dark() và oklch(from …), cần Chrome 123, Safari 18, Firefox 128 trở lên.' },
      { h: 'Giao diện tối' },
      { lang: 'tsx', code: `import { Switch, useTheme } from '@nmeowt/kami-ui';

export function ThemeSwitch() {
  const [theme, setTheme] = useTheme();
  return <Switch aria-label="Giao diện tối" checked={theme === 'dark'} onCheckedChange={(on) => setTheme(on ? 'dark' : 'light')} />;
}` },
      { p: 'Lựa chọn được lưu trong localStorage với key kami-theme. Đặt đoạn sau trong thẻ head để không nháy màu khi tải trang:' },
      { lang: 'html', code: `<script>
  try {
    if (localStorage.getItem('kami-theme') === 'dark') document.documentElement.classList.add('dark');
  } catch {}
</script>` },
      { h: 'Dùng token trong app' },
      { p: 'App dùng Tailwind có sẵn các class như bg-primary, bg-card, text-muted-foreground, border-border. App khác dùng biến trực tiếp, ví dụ var(--card).' },
    ],
  },
  {
    id: 'optional-deps', title: 'Gói kèm thư viện',
    blocks: [
      { prompt: 'Tôi muốn dùng [Chart] của Kami UI trong app này: cài gói kèm theo nó cần và import từ đúng subpath.' },
      { p: 'Các component này không nằm trong @nmeowt/kami-ui, import qua subpath và cài thêm thư viện:' },
      { list: ['@nmeowt/kami-ui/calendar: react-day-picker, date-fns', '@nmeowt/kami-ui/carousel: embla-carousel-react', '@nmeowt/kami-ui/chart: recharts', '@nmeowt/kami-ui/command: cmdk', '@nmeowt/kami-ui/date-range-picker: react-day-picker, date-fns', '@nmeowt/kami-ui/image-crop: react-easy-crop', '@nmeowt/kami-ui/markdown: react-markdown, remark-gfm', '@nmeowt/kami-ui/rich-text-editor: @tiptap/react, @tiptap/starter-kit, @tiptap/extensions, @tiptap/pm'] },
    ],
  },
  {
    id: 'publish', title: 'Publish',
    blocks: [
      { prompt: 'Phát hành bản mới của @nmeowt/kami-ui: tăng version, cập nhật CHANGELOG.md, chạy thử dry-run và hỏi tôi trước khi publish.' },
      { p: 'Gói phát hành lên npm với tên @nmeowt/kami-ui: công khai, giấy phép MIT. Ai cũng tải và đọc được mã đã phát hành.' },
      { h: 'npm' },
      { lang: 'bash', code: 'npm login\nbun publish --dry-run   # xem trước danh sách file, chưa đẩy lên\nbun publish' },
      { h: 'Mỗi lần phát hành' },
      { list: [
        'Tăng version trong package.json và ghi thay đổi vào CHANGELOG.md.',
        'Chạy bun publish. Typecheck và build tự chạy trước khi đóng gói.',
      ] },
      { h: 'Chọn số version' },
      { list: ['patch: sửa lỗi, không đổi cách dùng', 'minor: thêm component hoặc prop', 'major: đổi tên, xóa prop, đổi hành vi. Khi còn 0.x thì dùng minor'] },
    ],
  },
];

export const GUIDES: Record<Locale, Guide[]> = { en, vi };
