import { Tabs, TabsContent, TabsList, TabsTrigger } from '@nmeowt/kami-ui';
import Dashboard from '../blocks/dashboard.tsx';
import chatCode from '../blocks/chat.tsx?raw';
import dashboardCode from '../blocks/dashboard.tsx?raw';
import Login from '../blocks/login.tsx';
import loginCode from '../blocks/login.tsx?raw';
import Settings from '../blocks/settings.tsx';
import settingsCode from '../blocks/settings.tsx?raw';
import Files from '../blocks/files.tsx';
import filesCode from '../blocks/files.tsx?raw';
import Landing from '../blocks/landing.tsx';
import landingCode from '../blocks/landing.tsx?raw';
import Otp from '../blocks/otp.tsx';
import otpCode from '../blocks/otp.tsx?raw';
import Pricing from '../blocks/pricing.tsx';
import pricingCode from '../blocks/pricing.tsx?raw';
import KamiSlide from '../blocks/slide.tsx';
import slideCode from '../blocks/slide.tsx?raw';
import { Code } from '../code.tsx';
import { useT } from '../locale.ts';

// Chat fills the screen (fixed sidebar), so preview it in an iframe.
const ChatPreview = () => <iframe title="Chat app" src="#demo-chat" className="block h-[40rem] w-full bg-background" />;

const BLOCKS = [
  { title: ['Chat app', 'Ứng dụng chat'], View: ChatPreview, code: chatCode },
  { title: ['Kami Slide', 'Kami Slide'], View: KamiSlide, code: slideCode },
  { title: ['Admin dashboard', 'Dashboard quản trị'], View: Dashboard, code: dashboardCode },
  { title: ['Sign in', 'Đăng nhập'], View: Login, code: loginCode },
  { title: ['Settings', 'Cài đặt'], View: Settings, code: settingsCode },
  { title: ['File manager', 'Quản lý file'], View: Files, code: filesCode },
  { title: ['Pricing', 'Bảng giá'], View: Pricing, code: pricingCode },
  { title: ['Landing page', 'Landing page'], View: Landing, code: landingCode },
  { title: ['OTP verification', 'Xác nhận OTP'], View: Otp, code: otpCode },
];

export function Blocks() {
  const t = useT();
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 md:px-8">
      <h1 className="text-3xl font-bold tracking-tight">Blocks</h1>
      <p className="mt-2 text-muted-foreground">{t('Ready-made screens built from Kami UI components. Copy the code and swap in your data.', 'Màn hình dựng sẵn từ component của Kami UI. Chép code rồi thay dữ liệu.')}</p>
      {BLOCKS.map(({ title, View, code }) => (
        <section key={title[0]} className="mt-10">
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <h2 className="text-lg font-semibold">{t(title[0], title[1])}</h2>
            {View === ChatPreview && <a href="#demo-chat" target="_blank" rel="noreferrer" className="text-primary underline underline-offset-4">{t('Open full screen', 'Mở toàn màn hình')}</a>}
          </div>
          <Tabs defaultValue="preview">
            <TabsList><TabsTrigger value="preview">{t('Preview', 'Xem thử')}</TabsTrigger><TabsTrigger value="code">Code</TabsTrigger></TabsList>
            <TabsContent value="preview" className="overflow-hidden rounded-2xl border"><View /></TabsContent>
            <TabsContent value="code"><Code code={code} /></TabsContent>
          </Tabs>
        </section>
      ))}
    </div>
  );
}
