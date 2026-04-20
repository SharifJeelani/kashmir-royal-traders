import { NextResponse } from 'next/server';
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import supabaseAdmin from '@/lib/supabaseAdmin';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const all = searchParams.get('all');

    let query = supabaseAdmin.from('hero_slides').select('*').order('sort_order');

    if (!all) query = query.eq('active', true);

    const { data, error } = await query;
    if (error) throw error;

    return NextResponse.json(data || []);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const supabase = createRouteHandlerClient({ cookies });
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { data: profile } = await supabaseAdmin.from('profiles').select('role').eq('id', session.user.id).single();
    if (!profile || profile.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    const body = await request.json();
    const { image_url, title, subtitle, sort_order } = body;

    if (!image_url) return NextResponse.json({ error: 'Image URL is required' }, { status: 400 });

    const { data, error } = await supabaseAdmin
      .from('hero_slides')
      .insert({ image_url, title, subtitle, sort_order: sort_order || 0, active: true })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ slide: data }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
