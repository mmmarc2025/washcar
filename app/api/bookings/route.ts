import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
    try {
        const bookings = await prisma.booking.findMany({
            orderBy: { startTime: 'desc' },
        });
        return NextResponse.json(bookings);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch bookings' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { customerName, phone, serviceType, startTime } = body;

        const booking = await prisma.booking.create({
            data: {
                customerName,
                phone,
                serviceType,
                startTime: new Date(startTime),
                status: 'PENDING',
            },
        });

        return NextResponse.json(booking);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 });
    }
}
