import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json(
    { 
      status: 'healthy', 
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV,
      mswEnabled: process.env.NEXT_PUBLIC_API_MOCKING === 'enabled'
    },
    { status: 200 }
  );
} 