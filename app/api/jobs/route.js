import { JOBS } from '@/lib/mockData';
import { NextResponse } from 'next/server';

// In-memory store for Stage 1 (replaced by MongoDB in Stage 2)
let jobsStore = [...JOBS];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const type = searchParams.get('type');
  const q = searchParams.get('q')?.toLowerCase();

  let results = [...jobsStore];
  if (category) results = results.filter(j => j.category === category);
  if (type) results = results.filter(j => j.type === type);
  if (q) results = results.filter(j =>
    j.title.toLowerCase().includes(q) ||
    j.description.toLowerCase().includes(q) ||
    j.skills.some(s => s.toLowerCase().includes(q))
  );

  return NextResponse.json({ success: true, count: results.length, data: results });
}

export async function POST(request) {
  const body = await request.json();
  const newJob = {
    id: String(Date.now()),
    postedAt: 'Just now',
    proposals: 0,
    ...body,
  };
  jobsStore.unshift(newJob);
  return NextResponse.json({ success: true, data: newJob }, { status: 201 });
}