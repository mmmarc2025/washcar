import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
    try {
        const setting = await prisma.systemSetting.findUnique({
            where: { key: 'GEMINI_SYSTEM_PROMPT' },
        });
        return NextResponse.json({ prompt: setting?.value || '' });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch settings' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { prompt } = body;

        const setting = await prisma.systemSetting.upsert({
            where: { key: 'GEMINI_SYSTEM_PROMPT' },
            update: { value: prompt },
            create: { key: 'GEMINI_SYSTEM_PROMPT', value: prompt, description: 'System instruction for Gemini AI' },
        });

        return NextResponse.json(setting);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to save settings' }, { status: 500 });
    }
}
