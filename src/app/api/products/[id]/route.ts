import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'products.json');

function getLocalProducts() {
  try {
    const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
    const data = JSON.parse(fileContent);
    return data.products || [];
  } catch (error) {
    console.error("Error reading local products:", error);
    return [];
  }
}

function saveLocalProducts(products: any[]) {
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify({ products }, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error("Error writing local products:", error);
    return false;
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const id = (await params).id;
    const body = await request.json();
    
    const products = getLocalProducts();
    const index = products.findIndex((p: any) => p.id === id || p.fid === id);
    
    if (index === -1) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    
    const imagesArray = body.images && body.images.length > 0 ? body.images : (body.image ? [body.image] : []);
    const updatedProduct = {
      ...products[index],
      ...body,
      id: products[index].id,
      images: imagesArray,
      image: imagesArray[0] || products[index].image || '',
      updatedAt: new Date().toISOString()
    };
    
    products[index] = updatedProduct;
    const saved = saveLocalProducts(products);
    
    if (!saved) {
      return NextResponse.json({ error: 'Failed to save to local file' }, { status: 500 });
    }
    
    return NextResponse.json({ ...updatedProduct, fid: updatedProduct.id });
  } catch (error: any) {
    console.error("PUT Products Error: ", error);
    return NextResponse.json({ error: 'Failed to update product in database' }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const id = (await params).id;
    const products = getLocalProducts();
    const index = products.findIndex((p: any) => p.id === id || p.fid === id);
    
    if (index === -1) {
       return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    
    products.splice(index, 1);
    const saved = saveLocalProducts(products);
    
    if (!saved) {
       return NextResponse.json({ error: 'Failed to save to local file' }, { status: 500 });
    }
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("DELETE Products Error: ", error);
    return NextResponse.json({ error: 'Failed to delete product from database' }, { status: 500 });
  }
}
