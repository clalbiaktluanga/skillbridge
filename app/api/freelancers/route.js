import { FREELANCERS } from '@/lib/mockData';
import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const q = searchParams.get('q')?.toLowerCase();
  const availability = searchParams.get('availability');

  let results = [...FREELANCERS];
  if (category) results = results.filter(f => f.category === category);
  if (availability) results = results.filter(f => f.availability === availability);
  if (q) results = results.filter(f =>
    f.name.toLowerCase().includes(q) ||
    f.title.toLowerCase().includes(q) ||
    f.skills.some(s => s.toLowerCase().includes(q))
  );

  return NextResponse.json({ success: true, count: results.length, data: results });
}