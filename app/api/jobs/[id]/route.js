import { JOBS } from '@/lib/mockData';
import { NextResponse } from 'next/server';

let jobsStore = [...JOBS];

export async function GET(request, { params }) {
  const job = jobsStore.find(j => j.id === params.id);
  if (!job) return NextResponse.json({ success: false, message: 'Job not found' }, { status: 404 });
  return NextResponse.json({ success: true, data: job });
}

export async function PUT(request, { params }) {
  const body = await request.json();
  const idx = jobsStore.findIndex(j => j.id === params.id);
  if (idx === -1) return NextResponse.json({ success: false, message: 'Job not found' }, { status: 404 });
  jobsStore[idx] = { ...jobsStore[idx], ...body };
  return NextResponse.json({ success: true, data: jobsStore[idx] });
}

export async function DELETE(request, { params }) {
  const idx = jobsStore.findIndex(j => j.id === params.id);
  if (idx === -1) return NextResponse.json({ success: false, message: 'Job not found' }, { status: 404 });
  jobsStore.splice(idx, 1);
  return NextResponse.json({ success: true, message: 'Job deleted' });
}