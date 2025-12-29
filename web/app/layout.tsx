import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Auto Battler - PvE Arena',
  description: 'Tibia-like auto battler game',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="/assets/logo.png" />
        <link rel="preload" href="/fonts/tibia-outlined-fill.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/tibia-outlined.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
        <link rel="preload" href="/_next/static/media/2e6e85c287672415-s.p.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
        <style dangerouslySetInnerHTML={{ __html: `
          @font-face {
            font-family: '__fontFilled_d2826e';
            src: url('/_next/static/media/2e6e85c287672415-s.p.ttf') format('truetype');
            font-display: swap;
          }
          @font-face {
            font-family: '__fontFilled_Fallback_d2826e';
            src: local('Arial');
            ascent-override: 87.86%;
            descent-override: 7.32%;
            line-gap-override: 10.52%;
            size-adjust: 85.37%;
          }
          @font-face {
            font-family: 'tibiaOutlinedFill';
            src: url('/fonts/tibia-outlined-fill.ttf') format('truetype');
            font-display: swap;
          }
          @font-face {
            font-family: 'tibiaOutlined';
            src: url('/fonts/tibia-outlined.ttf') format('truetype');
            font-display: swap;
          }
          body {
            --font-filled: '__fontFilled_d2826e', '__fontFilled_Fallback_d2826e';
            --font-outlined-fill: "tibiaOutlinedFill";
          }
        `}} />
      </head>
      <body>{children}</body>
    </html>
  )
}
