// app/api/cron/close-expired-jobs/route.ts

import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(req: Request) {
  const url = new URL(req.url);
  const tokenFromQuery = url.searchParams.get('token');
  const tokenFromHeader = req.headers.get('authorization')?.replace('Bearer ', '');

  const token = tokenFromQuery || tokenFromHeader;

  if (token !== process.env.CRON_SECRET_TOKEN) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const result = await prisma.job.updateMany({
    where: {
      dateClosing: {
        lt: new Date(),
      },
      status: 'active',
    },
    data: {
      status: 'closed',
    },
  });

  return NextResponse.json({ message: `${result.count} job(s) closed.` });
}
