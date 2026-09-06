import { NextResponse } from 'next/server';
import { getFabrics, persistFabricUpdate, deleteFabric, FunnelFabric } from '@/lib/fabrics-store';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const fabrics = await getFabrics();
    return NextResponse.json(fabrics, {
      headers: {
        'Cache-Control': 'no-store, max-age=0'
      }
    });
  } catch (error) {
    console.error("Error fetching fabrics:", error);
    return NextResponse.json({ error: "Failed to fetch fabrics" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const updatedFabric = await request.json() as Partial<FunnelFabric> & { id: string };

    if (!updatedFabric.id) {
      return NextResponse.json({ error: "Fabric ID is required" }, { status: 400 });
    }

    const result = await persistFabricUpdate(updatedFabric);

    if (!result.success) {
      return NextResponse.json({ error: result.error || "Failed to update fabric" }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      fabric: result.fabric
    }, {
      headers: {
        'Cache-Control': 'no-store, max-age=0'
      }
    });
  } catch (error) {
    console.error("Error updating fabric:", error);
    return NextResponse.json({ error: "Failed to update fabric" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const newFabric = await request.json() as Partial<FunnelFabric>;

    if (!newFabric.name) {
      return NextResponse.json({ error: "Fabric name is required" }, { status: 400 });
    }

    const id = newFabric.id || `fab-${Date.now()}`;
    const result = await persistFabricUpdate({
      ...newFabric,
      id
    });

    if (!result.success) {
      return NextResponse.json({ error: result.error || "Failed to create fabric" }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      fabric: result.fabric
    }, {
      headers: {
        'Cache-Control': 'no-store, max-age=0'
      }
    });
  } catch (error) {
    console.error("Error creating fabric:", error);
    return NextResponse.json({ error: "Failed to create fabric" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    let id = searchParams.get('id');

    if (!id) {
      try {
        const body = await request.json();
        id = body.id;
      } catch (e) {}
    }

    if (!id) {
      return NextResponse.json({ error: "Fabric ID is required" }, { status: 400 });
    }

    const result = await deleteFabric(id);

    if (!result.success) {
      return NextResponse.json({ error: result.error || "Failed to delete fabric" }, { status: 400 });
    }

    return NextResponse.json({
      success: true
    }, {
      headers: {
        'Cache-Control': 'no-store, max-age=0'
      }
    });
  } catch (error) {
    console.error("Error deleting fabric:", error);
    return NextResponse.json({ error: "Failed to delete fabric" }, { status: 500 });
  }
}
