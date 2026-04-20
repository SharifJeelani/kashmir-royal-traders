import { NextResponse } from 'next/server';
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import supabaseAdmin from '@/lib/supabaseAdmin';

export async function GET() {
  try {
    const supabase = createRouteHandlerClient({ cookies });
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { data: profile } = await supabaseAdmin
      .from('profiles').select('role').eq('id', session.user.id).single();
    if (!profile || profile.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const [
      { count: productCount },
      { count: orderCount },
      { count: pendingCount },
      { data: revenueData },
    ] = await Promise.all([
      supabaseAdmin.from('products').select('*', { count: 'exact', head: true }),
      supabaseAdmin.from('orders').select('*', { count: 'exact', head: true }),
      supabaseAdmin.from('orders').select('*', { count: 'exact', head: true }).eq('order_status', 'Pending'),
      supabaseAdmin.from('orders').select('total_amount').neq('order_status', 'Cancelled'),
    ]);

    const totalRevenue = (revenueData || []).reduce((sum, o) => sum + (parseFloat(o.total_amount) || 0), 0);

    return NextResponse.json({
      products: productCount || 0,
      orders: orderCount || 0,
      pendingOrders: pendingCount || 0,
      totalRevenue,
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
