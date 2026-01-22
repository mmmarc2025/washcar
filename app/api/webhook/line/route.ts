import { NextResponse } from 'next/server';
import { validateSignature, WebhookEvent } from '@line/bot-sdk';
import { lineConfig, lineClient } from '@/lib/line';
import { chatWithGemini } from '@/lib/gemini';

export async function POST(req: Request) {
    try {
        const body = await req.text();
        const signature = req.headers.get('x-line-signature') as string;

        if (!lineConfig.channelSecret) {
            console.error('LINE_CHANNEL_SECRET is not set');
            return NextResponse.json({ message: 'Server configuration error' }, { status: 500 });
        }

        if (!signature || !validateSignature(body, lineConfig.channelSecret, signature)) {
            return NextResponse.json({ message: 'Invalid signature' }, { status: 401 });
        }

        const data = JSON.parse(body);
        const events: WebhookEvent[] = data.events;

        await Promise.all(
            events.map(async (event) => {
                if (event.type === 'message' && event.message.type === 'text') {
                    const userMessage = event.message.text;
                    const replyToken = event.replyToken;

                    // Call Gemini
                    // We could pass userId for history context in future: event.source.userId
                    const aiResponse = await chatWithGemini(userMessage);

                    await lineClient.replyMessage({
                        replyToken: replyToken,
                        messages: [{ type: 'text', text: aiResponse }],
                    });
                }
            })
        );

        return NextResponse.json({ message: 'OK' });
    } catch (error) {
        console.error('Error in LINE webhook:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
}
