import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

// Replaces the original fetch("/api/config"). Set the links in .env.local
export function GET() {
  return NextResponse.json({
    apkUrlAppStore: process.env.APK_URL_APP_STORE ?? '#',
    apkUrlPlayStore: process.env.APK_URL_PLAY_STORE ?? '#',
  })
}
