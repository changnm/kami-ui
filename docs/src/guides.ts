import type { Locale } from '@kami/ui';

export type Block = { h: string } | { p: string } | { list: string[] } | { lang: string; code: string };
export type Guide = { id: string; title: string; blocks: Block[] };

const en: Guide[] = [
  {
    id: 'getting-started', title: 'Getting started',
    blocks: [
      { p: 'Kami UI is the shared React component library for KamiMind products, with the Kami theme and look. It requires React 19 and a bundler such as Vite or Next.js.' },
      { h: 'Foundation: Base UI' },
      { p: 'Kami UI components are built on Base UI (@base-ui/react), which handles keyboard, focus, overlays and screen readers. A few specialised parts use their own libraries: Calendar (react-day-picker), Command (cmdk), Carousel (embla), Chart (recharts), Toast (sonner). New components should use Base UI primitives; do not add Radix.' },
      { h: '1. Install' },
      { p: 'Before publishing, link it locally as described in "Local development". After publishing:' },
      { lang: 'bash', code: 'bun add @kami/ui' },
      { h: '2. Load the CSS' },
      { p: 'Pick exactly one of two options. Apps using Tailwind v4:' },
      { lang: 'css', code: '@import "tailwindcss";\n@import "@kami/ui/theme.css";\n@import "@kami/ui/fonts.css"; /* Be Vietnam Pro, drop it if the app has its own font */' },
      { p: 'Apps without Tailwind, or still on Tailwind v3:' },
      { lang: 'css', code: '@import "@kami/ui/styles.css"; /* prebuilt, includes a CSS reset */\n@import "@kami/ui/fonts.css";' },
      { h: '3. Wrap the app' },
      { lang: 'tsx', code: `import { Button, KamiProvider, toast } from '@kami/ui';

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
      { p: 'There are two ways to try the library in a real app before publishing. The examples assume two sibling folders: kami-ui and kami-slides.' },
      { h: 'Link: while editing the library' },
      { p: 'The app points straight at the kami-ui folder, so component edits show up immediately.' },
      { lang: 'bash', code: '# terminal 1, in kami-ui\nbun link          # register the package, only once\nbun run watch\n\n# terminal 2, in kami-slides\nbun link @kami/ui\nbun run dev' },
      { p: 'With Vite the app needs two settings. Without dedupe you may get two copies of React and an "Invalid hook call" error. Without fs.allow the fonts are blocked.' },
      { lang: 'ts', code: `import { defineConfig, searchForWorkspaceRoot } from 'vite';

export default defineConfig({
  resolve: { dedupe: ['react', 'react-dom'] },
  server: { fs: { allow: [searchForWorkspaceRoot(process.cwd()), '../kami-ui'] } },
});` },
      { h: 'Pack: check before publishing' },
      { p: 'Build the exact file npm would publish and install it. This catches missing files or wrong exports that linking hides.' },
      { lang: 'bash', code: '# in kami-ui, creates kami-ui-0.4.0.tgz\nbun pm pack\n\n# in kami-slides\nbun add ../kami-ui/kami-ui-0.4.0.tgz' },
      { p: 'Bump the version each time you pack again, because the package manager may use a cached copy.' },
      { h: 'Switch to the published version' },
      { lang: 'bash', code: 'bun add @kami/ui@latest' },
      { p: 'No app code changes, because the import names stay the same.' },
    ],
  },
  {
    id: 'theme', title: 'Theme',
    blocks: [
      { p: 'Components, font (Be Vietnam Pro), type sizes and corner radius are the same in every app. Apps differ only in color. The default is the KamiMind color. To change it, add one variable to the app CSS after the Kami UI import:' },
      { lang: 'css', code: ':root { --brand: #7048e8; }' },
      { p: '--primary, --primary-foreground, --primary-soft, --ring, --sidebar-primary and the --chart-1…5 scale are all derived from the brand color, for light and dark.' },
      { h: 'Changing other colors' },
      { p: 'Tokens such as --background, --card, --muted and --border can be overridden. Write light-dark(light, dark), because a single value applies to both themes:' },
      { lang: 'css', code: ':root {\n  --background: light-dark(#f4f6fc, #050813);\n  --card: light-dark(#ffffff, #121628);\n}' },
      { p: 'Dark mode is enabled with the .dark class or data-theme="dark". The theme uses light-dark() and oklch(from …), which need Chrome 123, Safari 18, Firefox 128 or newer.' },
      { h: 'Dark mode' },
      { lang: 'tsx', code: `import { Switch, useTheme } from '@kami/ui';

export function ThemeSwitch() {
  const [theme, setTheme] = useTheme();
  return <Switch label="Dark mode" checked={theme === 'dark'} onChange={(on) => setTheme(on ? 'dark' : 'light')} />;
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
      { p: 'These components are not in the @kami/ui entry point. Import them from a subpath and install the extra library:' },
      { list: ['@kami/ui/calendar: react-day-picker, date-fns', '@kami/ui/carousel: embla-carousel-react', '@kami/ui/chart: recharts', '@kami/ui/command: cmdk', '@kami/ui/date-range-picker: react-day-picker, date-fns', '@kami/ui/image-crop: react-easy-crop', '@kami/ui/markdown: react-markdown, remark-gfm'] },
    ],
  },
  {
    id: 'publish', title: 'Publish',
    blocks: [
      { h: 'Decide once' },
      { list: [
        'Package name. Using @kami/ui requires owning the @kami scope on npm. Otherwise change name in package.json, the alias in docs/vite.config.ts and the imports in docs.',
        'Registry. The package is set to restricted access, which needs a paid npm account for private packages. To make it public, set publishConfig.access to public and choose a license instead of UNLICENSED.',
      ] },
      { h: 'npm' },
      { lang: 'bash', code: 'npm login\nbun publish --dry-run   # preview the file list without uploading\nbun publish' },
      { h: 'GitHub Packages' },
      { p: 'The scope must match the GitHub organisation or account. Add "registry": "https://npm.pkg.github.com" to publishConfig and put this .npmrc in both the library repo and the apps using it (the token needs write:packages to publish, read:packages to install):' },
      { lang: 'ini', code: '@your-org:registry=https://npm.pkg.github.com\n//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}' },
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
      { p: 'Kami UI là thư viện component React dùng chung cho các sản phẩm KamiMind: theme và kiểu dáng Kami. Cần React 19 và một bundler như Vite hoặc Next.js.' },
      { h: 'Nền: Base UI' },
      { p: 'Component của Kami UI dựng trên Base UI (@base-ui/react): bàn phím, focus, lớp nổi và trình đọc màn hình do Base UI lo. Một số phần chuyên biệt dùng thư viện riêng: Calendar (react-day-picker), Command (cmdk), Carousel (embla), Chart (recharts), Toast (sonner). Khi viết component mới, dùng primitive của Base UI, không thêm Radix.' },
      { h: '1. Cài đặt' },
      { p: 'Trước khi publish, link từ máy theo trang "Dùng local". Sau khi publish:' },
      { lang: 'bash', code: 'bun add @kami/ui' },
      { h: '2. Nạp CSS' },
      { p: 'Chọn đúng một trong hai cách. App dùng Tailwind v4:' },
      { lang: 'css', code: '@import "tailwindcss";\n@import "@kami/ui/theme.css";\n@import "@kami/ui/fonts.css"; /* Be Vietnam Pro, bỏ nếu app tự có font */' },
      { p: 'App không dùng Tailwind, hoặc còn ở Tailwind v3:' },
      { lang: 'css', code: '@import "@kami/ui/styles.css"; /* đã build sẵn, có kèm CSS reset */\n@import "@kami/ui/fonts.css";' },
      { h: '3. Bọc app' },
      { lang: 'tsx', code: `import { Button, KamiProvider, toast } from '@kami/ui';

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
      { p: 'Có hai cách thử thư viện trong app thật trước khi publish. Ví dụ dưới đây giả định hai thư mục nằm cạnh nhau: kami-ui và kami-slides.' },
      { h: 'Link: khi đang sửa thư viện' },
      { p: 'App trỏ thẳng vào thư mục kami-ui. Sửa component là app cập nhật ngay.' },
      { lang: 'bash', code: '# cửa sổ 1, trong kami-ui\nbun link          # đăng ký gói, chỉ cần một lần\nbun run watch\n\n# cửa sổ 2, trong kami-slides\nbun link @kami/ui\nbun run dev' },
      { p: 'Với Vite, app cần hai thiết lập. Thiếu dedupe thì có thể có hai bản React và gặp lỗi "Invalid hook call". Thiếu fs.allow thì font bị chặn.' },
      { lang: 'ts', code: `import { defineConfig, searchForWorkspaceRoot } from 'vite';

export default defineConfig({
  resolve: { dedupe: ['react', 'react-dom'] },
  server: { fs: { allow: [searchForWorkspaceRoot(process.cwd()), '../kami-ui'] } },
});` },
      { h: 'Pack: kiểm tra trước khi publish' },
      { p: 'Tạo đúng file mà npm sẽ phát hành rồi cài file đó. Cách này bắt được lỗi thiếu file hay sai exports mà link không thấy.' },
      { lang: 'bash', code: '# trong kami-ui, tạo kami-ui-0.4.0.tgz\nbun pm pack\n\n# trong kami-slides\nbun add ../kami-ui/kami-ui-0.4.0.tgz' },
      { p: 'Mỗi lần pack lại nên tăng version, vì trình quản lý gói có thể dùng bản đã cache.' },
      { h: 'Chuyển sang bản đã publish' },
      { lang: 'bash', code: 'bun add @kami/ui@latest' },
      { p: 'Code trong app không phải đổi gì, vì tên import giữ nguyên.' },
    ],
  },
  {
    id: 'theme', title: 'Theme',
    blocks: [
      { p: 'Component, font (Be Vietnam Pro), cỡ chữ và bo góc giống nhau ở mọi app. App chỉ khác nhau về màu. Mặc định là màu KamiMind. Muốn đổi, thêm một biến trong CSS của app, sau dòng import Kami UI:' },
      { lang: 'css', code: ':root { --brand: #7048e8; }' },
      { p: '--primary, --primary-foreground, --primary-soft, --ring, --sidebar-primary và dải --chart-1…5 đều tự tính từ brand, cho cả sáng và tối.' },
      { h: 'Đổi thêm màu khác' },
      { p: 'Tên token gồm (--background, --card, --muted, --border…) và ghi đè được. Viết light-dark(sáng, tối), vì một giá trị đơn sẽ áp cho cả hai giao diện:' },
      { lang: 'css', code: ':root {\n  --background: light-dark(#f4f6fc, #050813);\n  --card: light-dark(#ffffff, #121628);\n}' },
      { p: 'Giao diện tối bật bằng class .dark hoặc data-theme="dark". Theme dùng light-dark() và oklch(from …), cần Chrome 123, Safari 18, Firefox 128 trở lên.' },
      { h: 'Giao diện tối' },
      { lang: 'tsx', code: `import { Switch, useTheme } from '@kami/ui';

export function ThemeSwitch() {
  const [theme, setTheme] = useTheme();
  return <Switch label="Giao diện tối" checked={theme === 'dark'} onChange={(on) => setTheme(on ? 'dark' : 'light')} />;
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
      { p: 'Các component này không nằm trong @kami/ui, import qua subpath và cài thêm thư viện:' },
      { list: ['@kami/ui/calendar: react-day-picker, date-fns', '@kami/ui/carousel: embla-carousel-react', '@kami/ui/chart: recharts', '@kami/ui/command: cmdk', '@kami/ui/date-range-picker: react-day-picker, date-fns', '@kami/ui/image-crop: react-easy-crop', '@kami/ui/markdown: react-markdown, remark-gfm'] },
    ],
  },
  {
    id: 'publish', title: 'Publish',
    blocks: [
      { h: 'Chọn một lần' },
      { list: [
        'Tên gói. Muốn dùng @kami/ui thì phải sở hữu scope @kami trên npm. Nếu không, đổi name trong package.json, alias trong docs/vite.config.ts và các import trong docs.',
        'Nơi phát hành. Gói đang đặt access restricted: trên npm cần tài khoản trả phí cho gói riêng tư. Muốn công khai thì đổi publishConfig.access thành public và chọn giấy phép thay cho UNLICENSED.',
      ] },
      { h: 'npm' },
      { lang: 'bash', code: 'npm login\nbun publish --dry-run   # xem trước danh sách file, chưa đẩy lên\nbun publish' },
      { h: 'GitHub Packages' },
      { p: 'Scope phải trùng tên tổ chức hoặc tài khoản GitHub. Thêm "registry": "https://npm.pkg.github.com" vào publishConfig, và đặt file .npmrc này ở cả repo thư viện lẫn app dùng nó (token cần quyền write:packages để đẩy, read:packages để cài):' },
      { lang: 'ini', code: '@ten-to-chuc:registry=https://npm.pkg.github.com\n//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}' },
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
