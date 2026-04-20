import { NextResponse } from 'next/server';
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import supabaseAdmin from '@/lib/supabaseAdmin';

export async function GET(request) {
  try {
    const supabase = createRouteHandlerClient({ cookies });
    const { data: { session } } = await supabase.auth.getSession();

    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { data: profile } = await supabaseAdmin
      .from('profiles').select('role').eq('id', session.user.id).single();

    let query = supabaseAdmin.from('orders').select('*').order('created_at', { ascending: false });

    if (!profile || profile.role !== 'admin') {
      query = query.eq('user_id', session.user.id);
    }

    const { data, error } = await query;
    if (error) throw error;

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      customer_name, customer_email, customer_phone,
      address_line1, address_line2, city, state, pincode, country,
      items, total_amount, payment_method, user_id,
    } = body;

    if (!customer_name || !customer_email || !customer_phone || !address_line1 || !city || !state || !pincode || !items || !total_amount) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const { data, error } = await supabaseAdmin
      .from('orders')
      .insert({
        customer_name,
        customer_email,
        customer_phone,
        address_line1,
        address_line2: address_line2 || null,
        city,
        state,
        pincode,
        country: country || 'India',
        items,
        total_amount: parseFloat(total_amount),
        payment_method: payment_method || 'COD',
        payment_status: 'pending',
        order_status: 'Pending',
        user_id: user_id || null,
      })
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ order: data }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
