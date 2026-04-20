import { NextResponse } from 'next/server';
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import supabaseAdmin from '@/lib/supabaseAdmin';

export async function GET(request, { params }) {
  try {
    const { data, error } = await supabaseAdmin
      .from('products')
      .select('*')
      .eq('id', params.id)
      .single();

    if (error || !data) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const supabase = createRouteHandlerClient({ cookies });
    const { data: { session } } = await supabase.auth.getSession();

    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { data: profile } = await supabaseAdmin
      .from('profiles').select('role').eq('id', session.user.id).single();

    if (!profile || profile.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const {
      name, category, price, original_price, stock,
      short_description, full_description, tags, images,
      featured, active,
    } = body;

    const { data, error } = await supabaseAdmin
      .from('products')
      .update({
        name, category,
        price: parseFloat(price),
        original_price: original_price ? parseFloat(original_price) : null,
        stock: parseInt(stock) || 0,
        short_description: short_description || null,
        full_description: full_description || null,
        tags: tags || [],
        images: images || [],
        featured: featured || false,
        active: active !== undefined ? active : true,
      })
      .eq('id', params.id)
      .select()
      .single();

    if (error) throw error;

    return NextResponse.json({ product: data });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const supabase = createRouteHandlerClient({ cookies });
    const { data: { session } } = await supabase.auth.getSession();

    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { data: profile } = await supabaseAdmin
      .from('profiles').select('role').eq('id', session.user.id).single();

    if (!profile || profile.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Get product images to delete from storage
    const { data: product } = await supabaseAdmin
      .from('products').select('images').eq('id', params.id).single();

    if (product?.images?.length > 0) {
      const filePaths = product.images.map((url) => {
        const parts = url.split('/products/');
        return parts[1] || '';
      }).filter(Boolean);

      if (filePaths.length > 0) {
        await supabaseAdmin.storage.from('products').remove(filePaths);
      }
    }

    const { error } = await supabaseAdmin.from('products').delete().eq('id', params.id);
    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
