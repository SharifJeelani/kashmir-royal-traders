import { NextResponse } from 'next/server';
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import supabaseAdmin from '@/lib/supabaseAdmin';

export async function DELETE(request, { params }) {
  try {
    const supabase = createRouteHandlerClient({ cookies });
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { data: profile } = await supabaseAdmin.from('profiles').select('role').eq('id', session.user.id).single();
    if (!profile || profile.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    const { data: slide } = await supabaseAdmin.from('hero_slides').select('image_url').eq('id', params.id).single();

    if (slide?.image_url) {
      const parts = slide.image_url.split('/hero-slides/');
      if (parts[1]) {
        await supabaseAdmin.storage.from('hero-slides').remove([parts[1]]);
      }
    }

    const { error } = await supabaseAdmin.from('hero_slides').delete().eq('id', params.id);
    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const supabase = createRouteHandlerClient({ cookies });
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { data: profile } = await supabaseAdmin.from('profiles').select('role').eq('id', session.user.id).single();
    if (!profile || profile.role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    const body = await request.json();
    const { data, error } = await supabaseAdmin.from('hero_slides').update(body).eq('id', params.id).select().single();
    if (error) throw error;

    return NextResponse.json({ slide: data });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
