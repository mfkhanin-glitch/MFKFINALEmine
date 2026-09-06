"use client";
import { useState, useEffect, useRef } from 'react';
import { SeoManagerTab } from '@/components/admin/SeoManagerTab';

export default function AdminDashboard() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [isSaving, setIsSaving] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [inventorySectionFilter, setInventorySectionFilter] = useState<'all' | 'custom' | 'wedding' | 'formals' | 'couture'>('all');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'default' | 'name' | 'id' | 'images'>('default');

  // Drag and drop state
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{ done: number; total: number } | null>(null);
  const [customImageUrl, setCustomImageUrl] = useState('');
  
  // Inquiries state
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);
  const [activeTab, setActiveTab] = useState<'inventory' | 'categories' | 'fabrics' | 'inquiries' | 'blogs' | 'measurements' | 'seo'>('inventory');
  
  // Fabric Collections state
  const [fabrics, setFabrics] = useState<any[]>([]);
  const [loadingFabrics, setLoadingFabrics] = useState(false);
  const [editingFabric, setEditingFabric] = useState<any | null>(null);
  const [isCreatingFabric, setIsCreatingFabric] = useState(false);
  const [fabricSearchTerm, setFabricSearchTerm] = useState('');
  const [fabricCollectionFilter, setFabricCollectionFilter] = useState<'all' | 'suiting' | 'ethnic'>('all');
  const [fabricSilhouetteFilter, setFabricSilhouetteFilter] = useState<string>('all');
  const [isFabricSaving, setIsFabricSaving] = useState(false);
  const [deletingFabricId, setDeletingFabricId] = useState<string | null>(null);
  const [fabricUploadProgress, setFabricUploadProgress] = useState(false);
  const [fabricCustomUrl, setFabricCustomUrl] = useState('');
  const fabricFileInputRef = useRef<HTMLInputElement>(null);

  const [fabricForm, setFabricForm] = useState({
    id: '',
    refCode: '',
    name: '',
    collection: 'suiting' as 'suiting' | 'ethnic',
    subCategory: 'Italian Structured Wools',
    suitingOccasion: 'both' as 'formal' | 'party' | 'both',
    image: '',
    macroImage: '',
    description: '',
    composition: '',
    origin: 'Biella, Italy',
    weight: '290 GSM (All Season)',
    pattern: '',
    availability: 'In Stock' as 'In Stock' | 'Limited Edition' | 'Reserve',
    compatibleSilhouettes: ['suit', 'tuxedo', 'three-piece', 'double-breasted'] as string[],
  });

  // Category Covers state
  const [categoryCovers, setCategoryCovers] = useState<any[]>([]);
  const [loadingCategoryCovers, setLoadingCategoryCovers] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any | null>(null);
  const [categoryForm, setCategoryForm] = useState({
    id: '',
    title: '',
    subtitle: '',
    badge: '',
    coverImage: '',
    hubImage: '',
    desc: ''
  });
  const [categorySectionFilter, setCategorySectionFilter] = useState<'all' | 'wedding' | 'formals' | 'custom'>('all');
  const [isCategorySaving, setIsCategorySaving] = useState(false);
  const [categoryUploadProgress, setCategoryUploadProgress] = useState(false);
  const [categoryCustomUrl, setCategoryCustomUrl] = useState('');
  const categoryFileInputRef = useRef<HTMLInputElement>(null);

  // Measurements state
  const [measurements, setMeasurements] = useState<any[]>([]);
  const [loadingMeasurements, setLoadingMeasurements] = useState(false);
  
  // Blogs state
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loadingBlogs, setLoadingBlogs] = useState(false);
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);
  const [blogFormData, setBlogFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category: 'Journal',
    date: new Date().toISOString().split('T')[0],
    images: [] as string[]
  });
  
  const [formData, setFormData] = useState({
    name: '',
    categoryId: 'custom-tailoring/tuxedo',
    desc: '',
    images: [] as string[],
    id: ''
  });
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories = [
    // Custom Tailoring — Suits & Tuxedos
    { id: 'custom-tailoring/suits', label: 'Custom Tailoring > Suits & Tuxedos (Hub)', section: 'custom' },
    { id: 'custom-tailoring/tuxedo', label: 'Custom Tailoring > Suits & Tuxedos > Tuxedo', section: 'custom' },
    { id: 'custom-tailoring/suit', label: 'Custom Tailoring > Suits & Tuxedos > Two-Piece Suit', section: 'custom' },
    { id: 'custom-tailoring/three-piece', label: 'Custom Tailoring > Suits & Tuxedos > Three-Piece Suit', section: 'custom' },
    { id: 'custom-tailoring/double-breasted', label: 'Custom Tailoring > Suits & Tuxedos > Double Breasted', section: 'custom' },

    // Custom Tailoring — Custom Sherwani
    { id: 'custom-tailoring/sherwani', label: 'Custom Tailoring > Custom Royal Sherwani', section: 'custom' },

    // Custom Tailoring — Indo-Western
    { id: 'custom-tailoring/indo-western', label: 'Custom Tailoring > Indo-Western', section: 'custom' },

    // Custom Tailoring — Bandhgala
    { id: 'custom-tailoring/bandhgala', label: 'Custom Tailoring > Bandhgala / Jodhpuri Suit', section: 'custom' },

    // Wedding Wear
    { id: 'wedding/designer-suits', label: 'Wedding Wear > Designer Suits', section: 'wedding' },
    { id: 'wedding/indo-western', label: 'Wedding Wear > Indo-Western', section: 'wedding' },
    { id: 'wedding/sherwani', label: 'Wedding Wear > Sherwani', section: 'wedding' },
    { id: 'wedding/pattu-dhoti', label: 'Wedding Wear > Pattu-Dhoti', section: 'wedding' },
    { id: 'wedding/jodhpuri-suits', label: 'Wedding Wear > Jodhpuri Suits', section: 'wedding' },

    // MFK Couture (Women's Bridal)
    { id: 'couture/bridal-lehenga', label: "MFK Couture > Bridal Lehenga", section: 'couture' },

    // Formal Wear
    { id: 'formals/business-suits', label: 'Formal Wear > Business Suits', section: 'formals' },
    { id: 'formals/blazers', label: 'Formal Wear > Blazers', section: 'formals' },
    { id: 'formals/shirts', label: 'Formal Wear > Shirts', section: 'formals' },
  ];

    const [syncingInventory, setSyncingInventory] = useState(false);

  const handleSyncInventoryToCloud = async () => {
    if (!confirm('Sync full product catalog (all designer suits, bridal lehengas, and formalwear) to Supabase Cloud Storage?')) return;
    setSyncingInventory(true);
    try {
      const res = await fetch('/api/products/sync', { method: 'POST' });
      const data = await res.json();
      if (res.ok && data.success) {
        alert(data.message || 'Inventory synced to cloud!');
        await fetchProducts();
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('products-updated'));
        }
      } else {
        alert('Sync error: ' + (data.error || 'Failed to sync'));
      }
    } catch (e: any) {
      alert('Error syncing inventory: ' + e.message);
    }
    setSyncingInventory(false);
  };

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/products?t=${Date.now()}`, { cache: 'no-store' });
      const data = await res.json();
      setProducts(data);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  const fetchInquiries = async () => {
    setLoadingInquiries(true);
    try {
      const res = await fetch('/api/inquiries');
      if (res.ok) {
        const data = await res.json();
        setInquiries(data);
      }
    } catch (e) {
      console.error(e);
    }
    setLoadingInquiries(false);
  };

  const fetchBlogs = async () => {
    setLoadingBlogs(true);
    try {
      const res = await fetch(`/api/blogs?t=${Date.now()}`, { cache: 'no-store' });
      if (res.ok) setBlogs(await res.json());
    } catch (e) {
      console.error(e);
    }
    setLoadingBlogs(false);
  };

  const fetchMeasurements = async () => {
    setLoadingMeasurements(true);
    try {
      const res = await fetch('/api/measurements');
      if (res.ok) {
        const data = await res.json();
        setMeasurements(data);
      }
    } catch (e) {
      console.error(e);
    }
    setLoadingMeasurements(false);
  };

  const fetchCategoryCovers = async () => {
    setLoadingCategoryCovers(true);
    try {
      const res = await fetch(`/api/categories?t=${Date.now()}`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        setCategoryCovers(data);
      }
    } catch (e) {
      console.error(e);
    }
    setLoadingCategoryCovers(false);
  };

  const handleDeleteMeasurement = async (id: string) => {
    if (confirm('Are you sure you want to delete this measurement profile?')) {
      await fetch(`/api/measurements/${id}`, { method: 'DELETE' });
      fetchMeasurements();
    }
  };

  const fetchFabrics = async () => {
    setLoadingFabrics(true);
    try {
      const res = await fetch(`/api/fabrics?t=${Date.now()}`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        setFabrics(data);
      }
    } catch (e) {
      console.error(e);
    }
    setLoadingFabrics(false);
  };

  const handleOpenAddFabric = () => {
    setIsCreatingFabric(true);
    setEditingFabric(null);
    setFabricForm({
      id: `fab-${Date.now()}`,
      refCode: 'MFK-' + Math.floor(100 + Math.random() * 900),
      name: '',
      collection: 'suiting',
      subCategory: 'Italian Structured Wools',
      suitingOccasion: 'both',
      image: '',
      macroImage: '',
      description: '',
      composition: 'Super 140s Wool / Rich Blends',
      origin: 'Biella, Italy',
      weight: '280 GSM (All Season)',
      pattern: 'Solid / Structured',
      availability: 'In Stock',
      compatibleSilhouettes: ['suit', 'tuxedo', 'three-piece', 'double-breasted'],
    });
  };

  const handleOpenEditFabric = (fabric: any) => {
    setEditingFabric(fabric);
    setIsCreatingFabric(false);
    setFabricForm({
      id: fabric.id,
      refCode: fabric.refCode || '',
      name: fabric.name || '',
      collection: fabric.collection || 'suiting',
      subCategory: fabric.subCategory || '',
      suitingOccasion: fabric.suitingOccasion || 'both',
      image: fabric.image || '',
      macroImage: fabric.macroImage || fabric.image || '',
      description: fabric.description || '',
      composition: fabric.composition || '',
      origin: fabric.origin || '',
      weight: fabric.weight || '',
      pattern: fabric.pattern || '',
      availability: fabric.availability || 'In Stock',
      compatibleSilhouettes: fabric.compatibleSilhouettes || (fabric.collection === 'ethnic' ? ['sherwani', 'indo-western', 'bandhgala'] : ['suit', 'tuxedo', 'three-piece', 'double-breasted']),
    });
  };

  const handleSaveFabric = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fabricForm.name.trim() || !fabricForm.image.trim()) {
      alert('Please provide at least a fabric name and swatch image.');
      return;
    }

    setIsFabricSaving(true);
    try {
      const payload = {
        ...fabricForm,
        macroImage: fabricForm.macroImage || fabricForm.image,
      };

      let res;
      if (editingFabric) {
        res = await fetch('/api/fabrics', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      } else {
        res = await fetch('/api/fabrics', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
      }

      if (res.ok) {
        setEditingFabric(null);
        setIsCreatingFabric(false);
        await fetchFabrics();
        alert('Fabric swatch saved successfully!');
      } else {
        const err = await res.json();
        alert(err.error || 'Failed to save fabric.');
      }
    } catch (e: any) {
      alert(e.message || 'Error saving fabric swatch');
    }
    setIsFabricSaving(false);
  };

  const handleDeleteFabric = async (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete fabric "${name}"?`)) {
      try {
        const res = await fetch(`/api/fabrics?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
        if (res.ok) {
          fetchFabrics();
        } else {
          alert('Failed to delete fabric.');
        }
      } catch (e) {
        console.error(e);
      }
    }
  };

  const handleFabricImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFabricUploadProgress(true);
    try {
      const uploadData = new FormData();
      uploadData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: uploadData
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Upload failed');
      }

      const data = await res.json();
      setFabricForm(prev => ({
        ...prev,
        image: data.url,
        macroImage: prev.macroImage || data.url
      }));
    } catch (err: any) {
      alert('Error uploading fabric swatch: ' + err.message);
    } finally {
      setFabricUploadProgress(false);
      if (fabricFileInputRef.current) fabricFileInputRef.current.value = '';
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategoryCovers();
    fetchInquiries();
    fetchBlogs();
    fetchMeasurements();
    fetchFabrics();
  }, []);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.images.length === 0) {
      alert("Please upload at least 1 image for the piece.");
      return;
    }

    setIsSaving(true);
    try {
      const finalPayload = {
        ...formData,
        images: formData.images,
        image: formData.images[0] || ''
      };

      let res;
      if (editingId) {
        res = await fetch(`/api/products/${encodeURIComponent(editingId)}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(finalPayload),
        });
      } else {
        res = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(finalPayload),
        });
      }
      
      if (!res.ok) {
        const errorData = await res.json();
        alert(errorData.error || 'Failed to save piece');
        return;
      }

      alert(editingId ? "Piece updated successfully!" : "New piece added successfully!");
      setFormData({ name: '', categoryId: 'wedding/designer-suits', desc: '', images: [], id: '' });
      setEditingId(null);
      await fetchProducts();
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('products-updated'));
      }
    } catch (err: any) {
      alert(err?.message || "An error occurred while saving.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = (product: any) => {
    const defaultImages = product.images && product.images.length > 0 ? product.images : (product.image ? [product.image] : []);
    setFormData({
      id: String(product.id || ''),
      name: product.name || '',
      categoryId: product.categoryId || product.category || 'wedding/designer-suits',
      desc: product.desc || '',
      images: defaultImages
    });
    setEditingId(String(product.id));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string, name?: string) => {
    const pieceName = name ? `"${name}"` : 'this piece';
    if (!window.confirm(`Are you sure you want to delete ${pieceName} from inventory?`)) {
      return;
    }

    setDeletingId(id);

    // Optimistic instant UI removal
    setProducts(prev => prev.filter(p => String(p.id) !== String(id) && String(p.fid) !== String(id)));
    if (editingId === id) {
      setEditingId(null);
      setFormData({ name: '', categoryId: 'wedding/designer-suits', desc: '', images: [], id: '' });
    }

    try {
      const res = await fetch(`/api/products/${encodeURIComponent(id)}`, { 
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to delete from server');
      }
      await fetchProducts();
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('products-updated'));
      }
      alert(`Piece ${pieceName} was successfully deleted from inventory.`);
    } catch (err: any) {
      console.error('Delete error:', err);
      alert(err.message || 'Could not delete piece. Please try again.');
      await fetchProducts();
    } finally {
      setDeletingId(null);
    }
  };

  const removeImage = (index: number) => {
    const newImages = [...formData.images];
    newImages.splice(index, 1);
    setFormData(prev => ({ ...prev, images: newImages }));
  };

  // Move selected image to index 0 (makes it the thumbnail/cover)
  const setAsCover = (index: number) => {
    if (index === 0) return;
    const newImages = [...formData.images];
    const [selected] = newImages.splice(index, 1);
    newImages.unshift(selected);
    setFormData(prev => ({ ...prev, images: newImages }));
  };

  // Move image left or right to reorder gallery angles
  const moveImage = (index: number, direction: 'left' | 'right') => {
    const targetIndex = direction === 'left' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= formData.images.length) return;
    const newImages = [...formData.images];
    const temp = newImages[index];
    newImages[index] = newImages[targetIndex];
    newImages[targetIndex] = temp;
    setFormData(prev => ({ ...prev, images: newImages }));
  };

  // Add custom image path or URL
  const handleAddCustomImageUrl = () => {
    if (!customImageUrl.trim()) return;
    setFormData(prev => ({ ...prev, images: [...prev.images, customImageUrl.trim()] }));
    setCustomImageUrl('');
  };

  // Quick remove angle directly from product list without full edit
  const handleQuickRemoveAngle = async (product: any, imageIndexToRemove: number) => {
    const currentImages = product.images && product.images.length > 0 ? product.images : (product.image ? [product.image] : []);
    if (currentImages.length <= 1) {
      alert("This piece only has 1 image. If you want to delete the whole piece, use the Delete button.");
      return;
    }
    if (!confirm(`Remove angle image #${imageIndexToRemove + 1} from "${product.name}"?`)) return;
    
    const updatedImages = currentImages.filter((_: any, idx: number) => idx !== imageIndexToRemove);
    try {
      const res = await fetch(`/api/products/${encodeURIComponent(product.id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...product,
          images: updatedImages,
          image: updatedImages[0]
        }),
      });
      if (res.ok) {
        await fetchProducts();
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new CustomEvent('products-updated'));
        }
      } else {
        const errorData = await res.json().catch(() => ({}));
        alert(errorData.error || "Failed to remove angle.");
      }
    } catch (e: any) {
      console.error(e);
      alert(e.message || "Error updating piece.");
    }
  };

  // Drag and Drop Handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      await handleMultipleImagesUpload(e.dataTransfer.files);
    }
  };

  const handleFileInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      await handleMultipleImagesUpload(e.target.files);
    }
  };

  // Helper to compress image in browser if larger than 1.5MB or >1920px resolution
  const compressImageIfNeeded = async (file: File, maxDimension = 1920, quality = 0.85): Promise<File> => {
    if (!file.type.startsWith('image/') || file.size <= 1.5 * 1024 * 1024) {
      return file;
    }
    return new Promise((resolve) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(url);
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return resolve(file);
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => {
            if (!blob) return resolve(file);
            const compressedFile = new File([blob], file.name.replace(/\.[^/.]+$/, ".jpg"), {
              type: 'image/jpeg',
              lastModified: Date.now(),
            });
            resolve(compressedFile);
          },
          'image/jpeg',
          quality
        );
      };
      img.onerror = () => resolve(file);
      img.src = url;
    });
  };

  // Upload a single File to Cloudinary via the server-side API route
  const uploadToCloudinary = async (file: File, folder = 'mfk-products'): Promise<string> => {
    const fileToUpload = await compressImageIfNeeded(file);
    const form = new FormData();
    form.append('file', fileToUpload);
    form.append('folder', folder);
    const res = await fetch('/api/upload', { method: 'POST', body: form });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || `Upload failed with status ${res.status}`);
    }
    const data = await res.json();
    return data.url as string;
  };

  const handleMultipleImagesUpload = async (fileList: FileList) => {
    const validFiles = Array.from(fileList).filter(f => {
      const ok = f.type.startsWith('image/') || f.type.startsWith('video/');
      if (!ok) alert(`"${f.name}" is not a valid media format and was skipped.`);
      return ok;
    });
    if (validFiles.length === 0) return;

    setUploadProgress({ done: 0, total: validFiles.length });

    try {
      // Upload all images in parallel — Cloudinary handles compression
      const uploadOne = async (file: File): Promise<string> => {
        const url = await uploadToCloudinary(file, 'mfk-products');
        setUploadProgress(prev => prev ? { ...prev, done: prev.done + 1 } : prev);
        return url;
      };

      const newUrls = await Promise.all(validFiles.map(uploadOne));
      setFormData(prev => ({ ...prev, images: [...prev.images, ...newUrls] }));
    } catch (err) {
      console.error(err);
      alert('Failed to upload image(s). Please check your connection and try again.');
    } finally {
      setUploadProgress(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleBlogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (blogFormData.images.length === 0) {
      alert("Please upload at least 1 image for the blog.");
      return;
    }

    const finalBlogPayload = {
       ...blogFormData,
       slug: blogFormData.slug.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
       images: blogFormData.images,
       image: blogFormData.images[0] || ''
    };

    let res;
    if (editingBlogId) {
      res = await fetch(`/api/blogs/${encodeURIComponent(editingBlogId)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(finalBlogPayload),
      });
    } else {
      res = await fetch('/api/blogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(finalBlogPayload),
      });
    }

    if (!res.ok) {
      alert('Failed to save blog');
      return;
    }

    alert(editingBlogId ? "Blog post updated successfully!" : "Blog post published successfully!");
    setBlogFormData({ title: '', slug: '', excerpt: '', content: '', category: 'Journal', date: new Date().toISOString().split('T')[0], images: [] });
    setEditingBlogId(null);
    await fetchBlogs();
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('blogs-updated'));
    }
  };

  const handleBlogMultipleImagesUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const validFiles = Array.from(e.target.files).filter(f => f.type.startsWith('image/'));
      if (blogFormData.images.length + validFiles.length > 2) {
        alert("You can only upload a maximum of 2 images for a blog post.");
        return;
      }
      setUploadProgress({ done: 0, total: validFiles.length });
      try {
        const newUrls = await Promise.all(validFiles.map(f => uploadToCloudinary(f, 'mfk-blogs')));
        setBlogFormData(prev => ({ ...prev, images: [...prev.images, ...newUrls] }));
      } catch (err) {
        alert('Upload failed. Please try again.');
      } finally {
        setUploadProgress(null);
        e.target.value = '';
      }
    }
  };

  const removeBlogImage = (index: number) => {
    const newImages = [...blogFormData.images];
    newImages.splice(index, 1);
    setBlogFormData(prev => ({ ...prev, images: newImages }));
  };


  const handleBlogDelete = async (id: string) => {
    if (confirm('Delete this blog post?')) {
      await fetch(`/api/blogs/${encodeURIComponent(id)}`, { method: 'DELETE' });
      await fetchBlogs();
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('blogs-updated'));
      }
    }
  };

  // Section counts
  const customTailoringCount = products.filter(p => p.categoryId && (p.categoryId.startsWith('custom-tailoring') || p.categoryId === 'double-breasted' || p.categoryId === 'tuxedo' || p.categoryId === 'three-piece' || p.categoryId === 'suit' || p.categoryId === 'sherwani' || p.categoryId === 'bandhgala')).length;
  const weddingCount = products.filter(p => p.categoryId && p.categoryId.startsWith('wedding')).length;
  const formalsCount = products.filter(p => p.categoryId && p.categoryId.startsWith('formals')).length;
  const coutureCount = products.filter(p => p.categoryId && p.categoryId.startsWith('couture')).length;

  // Calculate count per category
  const categoryCounts = categories.reduce((acc, cat) => {
    acc[cat.id] = products.filter(p => {
      if (p.categoryId === cat.id) return true;
      if (cat.id === 'custom-tailoring/double-breasted' && (p.categoryId === 'custom-tailoring/double-breasted-suits' || p.categoryId === 'double-breasted')) return true;
      if (cat.id === 'custom-tailoring/tuxedo' && (p.categoryId === 'custom-tailoring/tuxedos' || p.categoryId === 'tuxedo')) return true;
      if (cat.id === 'custom-tailoring/three-piece' && (p.categoryId === 'custom-tailoring/three-piece-suits' || p.categoryId === 'three-piece')) return true;
      if (cat.id === 'custom-tailoring/suit' && (p.categoryId === 'custom-tailoring/two-piece-suit' || p.categoryId === 'suit')) return true;
      if (cat.id === 'custom-tailoring/sherwani' && (p.categoryId === 'custom-tailoring/sherwanis' || p.categoryId === 'sherwani')) return true;
      if (cat.id === 'custom-tailoring/bandhgala' && (p.categoryId === 'custom-tailoring/bandhgalas' || p.categoryId === 'bandhgala' || p.categoryId === 'bandhgala-jodhpuri')) return true;
      if (cat.id === 'custom-tailoring/indo-western' && (p.categoryId === 'custom-tailoring/indo-western' || p.categoryId === 'custom-tailoring/indo-western-3pc' || p.categoryId === 'custom-tailoring/indo-western-classic' || p.categoryId === 'indo-western')) return true;
      return false;
    }).length;
    return acc;
  }, {} as Record<string, number>);

  const filteredProducts = products
    .filter(p => {
      const matchesSearch = 
        !searchTerm ||
        (p.id && p.id.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (p.name && p.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (p.desc && p.desc.toLowerCase().includes(searchTerm.toLowerCase()));

      let matchesCategory = true;
      if (selectedCategoryFilter === 'all') {
        if (inventorySectionFilter === 'custom') {
          matchesCategory = !!(p.categoryId && (p.categoryId.startsWith('custom-tailoring') || p.categoryId === 'double-breasted' || p.categoryId === 'tuxedo' || p.categoryId === 'three-piece' || p.categoryId === 'suit' || p.categoryId === 'sherwani' || p.categoryId === 'bandhgala'));
        } else if (inventorySectionFilter === 'wedding') {
          matchesCategory = !!(p.categoryId && p.categoryId.startsWith('wedding'));
        } else if (inventorySectionFilter === 'formals') {
          matchesCategory = !!(p.categoryId && p.categoryId.startsWith('formals'));
        } else if (inventorySectionFilter === 'couture') {
          matchesCategory = !!(p.categoryId && p.categoryId.startsWith('couture'));
        } else {
          matchesCategory = true;
        }
      } else {
        matchesCategory = p.categoryId === selectedCategoryFilter ||
          (selectedCategoryFilter === 'custom-tailoring/double-breasted' && (p.categoryId === 'custom-tailoring/double-breasted-suits' || p.categoryId === 'double-breasted')) ||
          (selectedCategoryFilter === 'custom-tailoring/tuxedo' && (p.categoryId === 'custom-tailoring/tuxedos' || p.categoryId === 'tuxedo')) ||
          (selectedCategoryFilter === 'custom-tailoring/three-piece' && (p.categoryId === 'custom-tailoring/three-piece-suits' || p.categoryId === 'three-piece')) ||
          (selectedCategoryFilter === 'custom-tailoring/suit' && (p.categoryId === 'custom-tailoring/two-piece-suit' || p.categoryId === 'suit')) ||
          (selectedCategoryFilter === 'custom-tailoring/sherwani' && (p.categoryId === 'custom-tailoring/sherwanis' || p.categoryId === 'sherwani')) ||
          (selectedCategoryFilter === 'custom-tailoring/bandhgala' && (p.categoryId === 'custom-tailoring/bandhgalas' || p.categoryId === 'bandhgala' || p.categoryId === 'bandhgala-jodhpuri')) ||
          (selectedCategoryFilter === 'custom-tailoring/indo-western' && (p.categoryId === 'custom-tailoring/indo-western' || p.categoryId === 'custom-tailoring/indo-western-3pc' || p.categoryId === 'custom-tailoring/indo-western-classic' || p.categoryId === 'indo-western'));
      }

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'name') return (a.name || '').localeCompare(b.name || '');
      if (sortBy === 'id') return (a.id || '').localeCompare(b.id || '', undefined, { numeric: true });
      if (sortBy === 'images') {
        const aCount = (a.images?.length || (a.image ? 1 : 0));
        const bCount = (b.images?.length || (b.image ? 1 : 0));
        return bCount - aCount;
      }
      return 0;
    });

  const filteredFabrics = fabrics
    .filter((f) => {
      if (fabricCollectionFilter !== 'all' && f.collection !== fabricCollectionFilter) return false;
      if (fabricSilhouetteFilter !== 'all' && !(f.compatibleSilhouettes || []).includes(fabricSilhouetteFilter)) return false;
      if (fabricSearchTerm.trim()) {
        const q = fabricSearchTerm.toLowerCase();
        const mName = (f.name || '').toLowerCase().includes(q);
        const mRef = (f.refCode || '').toLowerCase().includes(q);
        const mSub = (f.subCategory || '').toLowerCase().includes(q);
        const mComp = (f.composition || '').toLowerCase().includes(q);
        const mOrigin = (f.origin || '').toLowerCase().includes(q);
        const mPattern = (f.pattern || '').toLowerCase().includes(q);
        if (!mName && !mRef && !mSub && !mComp && !mOrigin && !mPattern) return false;
      }
      return true;
    })
    .sort((a, b) => (a.name || '').localeCompare(b.name || ''));

  return (
    <div className="pb-16">
      {/* Tab switcher */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-white/10 pb-6">
        <button
          onClick={() => setActiveTab('inventory')}
          className={`px-5 py-2 text-xs uppercase tracking-[0.2em] font-bold transition-colors ${
            activeTab === 'inventory' ? 'bg-accent text-black' : 'text-white/50 border border-white/20 hover:text-white hover:border-white/40'
          }`}
        >
          Inventory ({products.length})
        </button>
        <button
          onClick={() => setActiveTab('categories')}
          className={`px-5 py-2 text-xs uppercase tracking-[0.2em] font-bold transition-colors flex items-center gap-2 ${
            activeTab === 'categories' ? 'bg-accent text-black' : 'text-white/50 border border-white/20 hover:text-white hover:border-white/40'
          }`}
        >
          <span>🖼️ Category Covers</span>
          <span className="text-[10px] opacity-80">({categoryCovers.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('fabrics')}
          className={`px-5 py-2 text-xs uppercase tracking-[0.2em] font-bold transition-colors flex items-center gap-2 ${
            activeTab === 'fabrics' ? 'bg-accent text-black' : 'text-white/50 border border-white/20 hover:text-white hover:border-white/40'
          }`}
        >
          <span>🧵 Fabric Collections</span>
          <span className="text-[10px] opacity-80">({fabrics.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('inquiries')}
          className={`px-5 py-2 text-xs uppercase tracking-[0.2em] font-bold transition-colors ${
            activeTab === 'inquiries' ? 'bg-accent text-black' : 'text-white/50 border border-white/20 hover:text-white hover:border-white/40'
          }`}
        >
          Inquiries
        </button>
        <button
          onClick={() => setActiveTab('blogs')}
          className={`px-5 py-2 text-xs uppercase tracking-[0.2em] font-bold transition-colors ${
            activeTab === 'blogs' ? 'bg-accent text-black' : 'text-white/50 border border-white/20 hover:text-white hover:border-white/40'
          }`}
        >
          Journal &amp; Blogs
        </button>
        <button
          onClick={() => setActiveTab('measurements')}
          className={`px-5 py-2 text-xs uppercase tracking-[0.2em] font-bold transition-colors ${
            activeTab === 'measurements' ? 'bg-accent text-black' : 'text-white/50 border border-white/20 hover:text-white hover:border-white/40'
          }`}
        >
          Custom Measurements ({measurements.length})
        </button>

        <button
          onClick={() => setActiveTab('seo')}
          className={`px-5 py-2 text-xs uppercase tracking-[0.2em] font-bold transition-colors flex items-center gap-2 ${
            activeTab === 'seo' ? 'bg-accent text-black' : 'text-white/50 border border-white/20 hover:text-white hover:border-white/40'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
          Google SEO &amp; Links
        </button>
      </div>

      {activeTab === 'inventory' && (
        <>
            {/* Product Form */}
            <div className={`bg-[#111] border p-8 mb-10 transition-all ${editingId ? 'border-accent shadow-[0_0_25px_rgba(196,172,94,0.15)]' : 'border-white/10'}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-white/10 pb-4">
                <div>
                  <h2 className="text-2xl font-serif text-white flex items-center gap-3">
                    {editingId ? (
                      <>
                        <span className="text-accent">Editing:</span>
                        <span>{formData.name || 'Piece'}</span>
                        <span className="text-xs font-mono uppercase bg-accent/20 text-accent px-2 py-0.5 rounded">ID: {formData.id}</span>
                      </>
                    ) : (
                      'Add New Piece to Inventory'
                    )}
                  </h2>
                  <p className="text-xs text-white/50 mt-1">
                    {editingId 
                      ? 'Update details, manage different angle photos, or reorder the cover image.' 
                      : 'Upload new garment designs with multiple camera angles and custom style codes.'}
                  </p>
                </div>

                {!editingId && (
                  <button
                    type="button"
                    disabled={syncingInventory}
                    onClick={handleSyncInventoryToCloud}
                    className="text-xs uppercase tracking-widest text-accent bg-accent/10 hover:bg-accent/20 border border-accent/40 px-4 py-2 rounded transition-all font-mono flex items-center gap-2 self-start sm:self-auto"
                    title="Push all committed designer suits and bridal lehengas to Supabase Cloud"
                  >
                    <span>{syncingInventory ? '⏳ Syncing...' : '⚡ Sync Catalog to Cloud'}</span>
                  </button>
                )}

                {editingId && (
                  <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
                    <button 
                      type="button" 
                      disabled={deletingId === editingId}
                      onClick={() => handleDelete(editingId, formData.name)}
                      className="text-xs uppercase tracking-widest text-red-300 hover:text-white bg-red-950/60 hover:bg-red-800 px-4 py-2 border border-red-800/60 transition-colors font-bold disabled:opacity-50"
                    >
                      {deletingId === editingId ? 'Deleting...' : '🗑️ Delete Piece'}
                    </button>
                    <button 
                      type="button" 
                      onClick={() => { setEditingId(null); setFormData({ name: '', categoryId: 'wedding/designer-suits', desc: '', images: [], id: '' }); }}
                      className="text-xs uppercase tracking-widest text-white/70 hover:text-white px-4 py-2 border border-white/20 hover:border-white/40"
                    >
                      Cancel Editing
                    </button>
                  </div>
                )}
              </div>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs uppercase tracking-widest text-white/50 block mb-2">Unique Style Code</label>
                  <input 
                    type="text" 
                    value={formData.id} 
                    onChange={(e) => setFormData({...formData, id: e.target.value})}
                    placeholder="Leave blank to auto-generate consecutively"
                    className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent"
                  />
                  <p className="text-[10px] text-accent mt-1 tracking-wider uppercase">Blank = System generates next consecutive ID for category</p>
                </div>
                
                <div>
                  <label className="text-xs uppercase tracking-widest text-white/50 block mb-2">Piece Name *</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name} 
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="text-xs uppercase tracking-widest text-white/50 block mb-2">Category Page *</label>
                  <select 
                    required
                    value={formData.categoryId} 
                    onChange={(e) => setFormData({...formData, categoryId: e.target.value})}
                    className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent"
                  >
                    <optgroup label="Custom Tailoring — Suits &amp; Tuxedos">
                      <option value="custom-tailoring/tuxedo">Custom Tailoring &gt; Suits &amp; Tuxedos &gt; Tuxedo</option>
                      <option value="custom-tailoring/suit">Custom Tailoring &gt; Suits &amp; Tuxedos &gt; Two-Piece Suit</option>
                      <option value="custom-tailoring/three-piece">Custom Tailoring &gt; Suits &amp; Tuxedos &gt; Three-Piece Suit</option>
                      <option value="custom-tailoring/double-breasted">Custom Tailoring &gt; Suits &amp; Tuxedos &gt; Double Breasted</option>
                    </optgroup>
                    <optgroup label="Custom Tailoring — Custom Sherwani">
                      <option value="custom-tailoring/sherwani">Custom Tailoring &gt; Custom Sherwani</option>
                    </optgroup>
                    <optgroup label="Custom Tailoring – Indo-Western">
                      <option value="custom-tailoring/indo-western">Custom Tailoring &gt; Indo-Western</option>
                    </optgroup>
                    <optgroup label="Custom Tailoring — Bandhgala">
                      <option value="custom-tailoring/bandhgala">Custom Tailoring &gt; Bandhgala / Jodhpuri</option>
                    </optgroup>
                    <optgroup label="Custom Tailoring — Wardrobe">
                      <option value="custom-tailoring/custom-blazers">Custom Tailoring &gt; Wardrobe &gt; Blazers</option>
                      <option value="custom-tailoring/custom-shirts">Custom Tailoring &gt; Wardrobe &gt; Shirts</option>
                      <option value="custom-tailoring/custom-trousers">Custom Tailoring &gt; Wardrobe &gt; Trousers</option>
                    </optgroup>
                    <optgroup label="Wedding Wear Collections">
                      <option value="wedding/designer-suits">Wedding Wear &gt; Designer Suits</option>
                      <option value="wedding/indo-western">Wedding Wear &gt; Indo-Western</option>
                      <option value="wedding/sherwani">Wedding Wear &gt; Sherwani</option>
                      <option value="wedding/pattu-dhoti">Wedding Wear &gt; Pattu-Dhoti</option>
                      <option value="wedding/jodhpuri-suits">Wedding Wear &gt; Jodhpuri Suits</option>
                    </optgroup>
                    <optgroup label="MFK Couture — Women's Bridal">
                      <option value="couture/bridal-lehenga">MFK Couture &gt; Bridal Lehenga</option>
                    </optgroup>
                    <optgroup label="Formal Wear Collections">
                      <option value="formals/business-suits">Formal Wear &gt; Business Suits</option>
                      <option value="formals/blazers">Formal Wear &gt; Blazers</option>
                      <option value="formals/shirts">Formal Wear &gt; Shirts</option>
                    </optgroup>
                  </select>
                </div>

                {/* GALLERY & MULTIPLE ANGLES MANAGEMENT */}
                <div className="md:col-span-2 bg-black/40 border border-white/10 p-6 rounded-sm space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <div>
                      <h3 className="text-sm font-semibold text-[#E8E0D0] uppercase tracking-wider flex items-center gap-2">
                        <span>📸 Multi-Angle Gallery &amp; Images</span>
                        <span className="bg-accent/20 text-accent text-xs px-2 py-0.5 rounded-full font-mono font-normal">
                          {formData.images.length} Angle{formData.images.length === 1 ? '' : 's'}
                        </span>
                      </h3>
                      <p className="text-[11px] text-white/50 mt-0.5">
                        The first image is the <strong className="text-accent">Cover Thumbnail</strong>. Click "★ Set Cover" or use ⬅/➡ to reorder angles.
                      </p>
                    </div>
                  </div>

                  {/* Thumbnail & Angles List */}
                  {formData.images.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                      {formData.images.map((img, idx) => (
                        <div
                          key={idx}
                          className={`relative group bg-[#111] border-2 rounded-sm overflow-hidden flex flex-col justify-between transition-all ${
                            idx === 0
                              ? 'border-accent shadow-[0_0_12px_rgba(180,145,60,0.35)]'
                              : 'border-white/15 hover:border-white/40'
                          }`}
                        >
                          {/* Image preview */}
                          <div className="relative aspect-[3/4] w-full bg-black/50 overflow-hidden">
                            {img.match(/\\.(mp4|mov|webm)$/i) || img.includes('/video/upload/') ? (
                              <video
                                src={img}
                                className="w-full h-full object-cover block"
                                muted
                                loop
                                playsInline
                                onMouseEnter={(e) => e.currentTarget.play()}
                                onMouseLeave={(e) => e.currentTarget.pause()}
                              />
                            ) : (
                              <img
                                src={img}
                                alt={`Angle ${idx + 1}`}
                                className="w-full h-full object-cover block"
                              />
                            )}

                            {/* Badge */}
                            <span className={`absolute top-2 left-2 text-[9px] uppercase font-bold px-1.5 py-0.5 rounded ${
                              idx === 0 ? 'bg-accent text-black' : 'bg-black/80 text-white/80'
                            }`}>
                              {idx === 0 ? '★ Cover' : `Angle #${idx + 1}`}
                            </span>

                            {/* Quick delete button on top-right */}
                            <button
                              type="button"
                              className="absolute top-2 right-2 bg-red-600 hover:bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] shadow-lg transition-transform hover:scale-110"
                              onClick={() => removeImage(idx)}
                              title="Delete this angle"
                            >
                              ✕
                            </button>
                          </div>

                          {/* Control Buttons under each thumbnail */}
                          <div className="p-2 bg-[#181818] border-t border-white/10 flex items-center justify-between text-[10px] gap-1">
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => moveImage(idx, 'left')}
                                className="px-1.5 py-1 bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed text-white rounded"
                                title="Move angle left"
                              >
                                ⬅
                              </button>
                              <button
                                type="button"
                                disabled={idx === formData.images.length - 1}
                                onClick={() => moveImage(idx, 'right')}
                                className="px-1.5 py-1 bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed text-white rounded"
                                title="Move angle right"
                              >
                                ➡
                              </button>
                            </div>

                            {idx !== 0 && (
                              <button
                                type="button"
                                onClick={() => setAsCover(idx)}
                                className="text-[9px] uppercase tracking-wider text-accent hover:underline font-bold"
                              >
                                Set Cover
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-6 text-center text-white/40 text-xs border border-dashed border-white/15 rounded">
                      No angle photos uploaded yet. Use the upload box below to add outfit photos.
                    </div>
                  )}

                  {/* Add URL / Path directly */}
                  <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-white/10">
                    <input
                      type="text"
                      placeholder="Or enter direct image path / URL (e.g. /images/indo-western/photo.jpg)..."
                      value={customImageUrl}
                      onChange={(e) => setCustomImageUrl(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddCustomImageUrl(); } }}
                      className="flex-1 bg-black border border-white/20 text-white text-xs p-2.5 outline-none focus:border-accent"
                    />
                    <button
                      type="button"
                      onClick={handleAddCustomImageUrl}
                      disabled={!customImageUrl.trim()}
                      className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      + Add Angle
                    </button>
                  </div>

                  {/* DRAG AND DROP MULTIPLE IMAGES UPLOAD */}
                  <div 
                    className={`w-full border-2 border-dashed p-8 text-center cursor-pointer transition-colors rounded-sm ${isDragging ? 'border-accent bg-accent/5' : 'border-white/20 hover:border-white/50 bg-black/60'}`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <input 
                       type="file" 
                       multiple
                       ref={fileInputRef} 
                       className="hidden" 
                       accept="image/*, video/*" 
                       onChange={handleFileInput}
                    />
                    {uploadProgress ? (
                       <div className="space-y-3">
                         <p className="text-accent animate-pulse text-sm">Compressing &amp; uploading...</p>
                         <div className="w-full max-w-xs mx-auto bg-white/10 rounded-full h-1.5">
                           <div
                             className="bg-accent h-1.5 rounded-full transition-all duration-300"
                             style={{ width: `${Math.round((uploadProgress.done / uploadProgress.total) * 100)}%` }}
                           />
                         </div>
                         <p className="text-xs text-white/40 uppercase tracking-widest">
                           {uploadProgress.done} / {uploadProgress.total} uploaded
                         </p>
                       </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="text-2xl text-white/40">📤</div>
                        <p className="text-white/80 text-xs">Drag &amp; Drop additional photos or <span className="text-accent underline font-semibold">Browse Files</span></p>
                        <p className="text-[10px] text-white/40 uppercase tracking-widest">Upload multiple angles simultaneously · Auto-compressed for high speed</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="text-xs uppercase tracking-widest text-white/50 block mb-2">Short Description</label>
                  <textarea 
                    rows={3}
                    value={formData.desc} 
                    onChange={(e) => setFormData({...formData, desc: e.target.value})}
                    className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent resize-none"
                  />
                </div>

                <div className="md:col-span-2 flex justify-end gap-4 mt-2">
                  {editingId && (
                    <button 
                      type="button" 
                      onClick={() => { setEditingId(null); setFormData({ name: '', categoryId: 'wedding/designer-suits', desc: '', images: [], id: '' }); }}
                      className="px-6 py-3 border border-white/20 text-white hover:bg-white/5 transition flex-1 md:flex-none uppercase text-xs tracking-wider"
                    >
                      Cancel Edit
                    </button>
                  )}
                  <button 
                    type="submit" 
                    disabled={isSaving || !!uploadProgress || formData.images.length === 0} 
                    className="hero-btn-secondary flex-1 md:flex-none disabled:opacity-50 disabled:cursor-not-allowed text-xs tracking-wider"
                  >
                    {isSaving ? (editingId ? 'Updating...' : 'Uploading...') : (editingId ? 'Save & Update Piece' : 'Upload Piece to Collection')}
                  </button>
                </div>
              </form>
            </div>

            {/* PRODUCT LIST & INVENTORY MANAGEMENT WITH CATEGORY FILTER */}
            <div className="space-y-6">
              {/* Header & Controls */}
              <div className="bg-[#111] border border-white/10 p-6 space-y-5">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-5">
                  <div>
                    <h2 className="text-2xl font-serif text-[#E8E0D0]">Manage Existing Inventory</h2>
                    <p className="text-xs text-white/50 mt-1">
                      Showing <strong className="text-accent">{filteredProducts.length}</strong> of {products.length} total pieces in catalog
                    </p>
                  </div>
                  
                  {/* Search Bar and Sort */}
                  <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                    <div className="relative flex-1 sm:w-72">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                         <span className="text-white/30 text-xs">🔍</span>
                      </div>
                      <input 
                        type="text" 
                        placeholder="Search ID, name, desc..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-black border border-white/20 text-white text-xs py-2.5 pl-8 pr-4 outline-none focus:border-accent"
                      />
                      {searchTerm && (
                        <button 
                          onClick={() => setSearchTerm('')}
                          className="absolute inset-y-0 right-0 pr-3 flex items-center text-white/40 hover:text-white text-xs"
                        >
                          ✕
                        </button>
                      )}
                    </div>

                    <select
                      value={sortBy}
                      onChange={(e: any) => setSortBy(e.target.value)}
                      className="bg-black border border-white/20 text-white text-xs py-2.5 px-3 outline-none focus:border-accent"
                    >
                      <option value="default">Default Order</option>
                      <option value="name">Sort: Name (A-Z)</option>
                      <option value="id">Sort: Style Code</option>
                      <option value="images">Sort: Most Photos First</option>
                    </select>
                  </div>
                </div>

                {/* 1. SECTION SWITCHER TABS (All / Custom Tailoring / Wedding / Formals) */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-3">
                    <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold mr-1">Collection Section:</span>
                    <button
                      type="button"
                      onClick={() => { setInventorySectionFilter('all'); setSelectedCategoryFilter('all'); }}
                      className={`px-3 py-1.5 text-xs rounded-sm uppercase tracking-wider font-semibold transition-all flex items-center gap-1.5 ${
                        inventorySectionFilter === 'all' && selectedCategoryFilter === 'all'
                          ? 'bg-accent text-black font-bold shadow-[0_0_12px_rgba(196,172,94,0.35)]'
                          : 'bg-black/60 text-white/70 border border-white/15 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      <span>All Catalog</span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${inventorySectionFilter === 'all' && selectedCategoryFilter === 'all' ? 'bg-black text-accent' : 'bg-white/10 text-white/60'}`}>
                        {products.length}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => { setInventorySectionFilter('custom'); setSelectedCategoryFilter('all'); }}
                      className={`px-3 py-1.5 text-xs rounded-sm uppercase tracking-wider font-semibold transition-all flex items-center gap-1.5 ${
                        inventorySectionFilter === 'custom'
                          ? 'bg-accent text-black font-bold shadow-[0_0_12px_rgba(196,172,94,0.35)]'
                          : 'bg-black/60 text-white/70 border border-white/15 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      <span>✂️ Custom Tailoring</span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${inventorySectionFilter === 'custom' ? 'bg-black text-accent' : 'bg-white/10 text-white/60'}`}>
                        {customTailoringCount}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => { setInventorySectionFilter('wedding'); setSelectedCategoryFilter('all'); }}
                      className={`px-3 py-1.5 text-xs rounded-sm uppercase tracking-wider font-semibold transition-all flex items-center gap-1.5 ${
                        inventorySectionFilter === 'wedding'
                          ? 'bg-accent text-black font-bold shadow-[0_0_12px_rgba(196,172,94,0.35)]'
                          : 'bg-black/60 text-white/70 border border-white/15 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      <span>👑 Wedding Wear</span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${inventorySectionFilter === 'wedding' ? 'bg-black text-accent' : 'bg-white/10 text-white/60'}`}>
                        {weddingCount}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => { setInventorySectionFilter('formals'); setSelectedCategoryFilter('all'); }}
                      className={`px-3 py-1.5 text-xs rounded-sm uppercase tracking-wider font-semibold transition-all flex items-center gap-1.5 ${
                        inventorySectionFilter === 'formals'
                          ? 'bg-accent text-black font-bold shadow-[0_0_12px_rgba(196,172,94,0.35)]'
                          : 'bg-black/60 text-white/70 border border-white/15 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      <span>👔 Formal Wear</span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${inventorySectionFilter === 'formals' ? 'bg-black text-accent' : 'bg-white/10 text-white/60'}`}>
                        {formalsCount}
                      </span>
                    </button>
                  </div>

                  {/* 2. SPECIFIC SUBCATEGORY PILLS */}
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-widest text-white/40 block font-medium">
                      Filter by Specific Sub-Category ({inventorySectionFilter === 'all' ? 'All Sections' : inventorySectionFilter === 'custom' ? 'Custom Tailoring' : inventorySectionFilter === 'wedding' ? 'Wedding Wear' : 'Formal Wear'}):
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedCategoryFilter('all')}
                        className={`px-3 py-1.5 text-xs rounded-sm uppercase tracking-wider transition-colors flex items-center gap-1.5 ${
                          selectedCategoryFilter === 'all'
                            ? 'bg-white text-black font-bold shadow-[0_0_8px_rgba(255,255,255,0.4)]'
                            : 'bg-black/40 text-white/60 border border-white/10 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        <span>{inventorySectionFilter === 'custom' ? 'All Custom Tailoring' : inventorySectionFilter === 'wedding' ? 'All Wedding' : inventorySectionFilter === 'formals' ? 'All Formals' : 'All Pieces'}</span>
                        <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${selectedCategoryFilter === 'all' ? 'bg-black text-white' : 'bg-white/10 text-white/60'}`}>
                          {inventorySectionFilter === 'custom' ? customTailoringCount : inventorySectionFilter === 'wedding' ? weddingCount : inventorySectionFilter === 'formals' ? formalsCount : products.length}
                        </span>
                      </button>

                      {categories
                        .filter(c => inventorySectionFilter === 'all' || c.section === inventorySectionFilter)
                        .map((c) => {
                          const count = categoryCounts[c.id] || 0;
                          const isSelected = selectedCategoryFilter === c.id;
                          return (
                            <button
                              key={`filter-${c.id}`}
                              type="button"
                              onClick={() => setSelectedCategoryFilter(c.id)}
                              className={`px-3 py-1.5 text-xs rounded-sm uppercase tracking-wider transition-colors flex items-center gap-1.5 ${
                                isSelected
                                  ? 'bg-accent text-black font-bold shadow-[0_0_10px_rgba(196,172,94,0.3)]'
                                  : 'bg-black/60 text-white/70 border border-white/15 hover:border-white/40 hover:text-white'
                              }`}
                            >
                              <span>{c.label.replace(/Custom Tailoring > |Wedding Wear > |Formal Wear > /g, '')}</span>
                              <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${isSelected ? 'bg-black text-accent' : 'bg-white/10 text-white/60'}`}>
                                {count}
                              </span>
                            </button>
                          );
                        })}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Product Cards List with All Angles Preview */}
              {loading ? (
                 <p className="text-accent italic py-8 text-center animate-pulse">Loading database...</p>
              ) : (
                <div className="grid grid-cols-1 gap-4">
                  {filteredProducts.map((product, idx) => {
                    const productImages = product.images && product.images.length > 0 
                      ? product.images 
                      : (product.image ? [product.image] : []);
                    const coverImg = productImages[0] || '';

                    return (
                      <div 
                        key={product.id ? `prod-${product.id}-${idx}` : `prod-idx-${idx}`} 
                        className={`bg-[#111] border p-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 transition-all rounded-sm ${
                          editingId === product.id ? 'border-accent bg-accent/[0.03]' : 'border-white/10 hover:border-white/25'
                        }`}
                      >
                        {/* Left Info & Images */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 w-full lg:w-auto">
                          {/* Cover Photo */}
                          <div className="relative shrink-0 w-20 h-28 bg-black rounded overflow-hidden border border-white/15 shadow">
                            {coverImg.match(/\\.(mp4|mov|webm)$/i) || coverImg.includes('/video/upload/') ? (
                              <video src={coverImg} className="w-full h-full object-cover" muted loop playsInline />
                            ) : (
                              <img src={coverImg} className="w-full h-full object-cover" alt={product.name} />
                            )}
                            <span className="absolute bottom-0 left-0 right-0 bg-accent text-black text-[8px] font-bold uppercase text-center py-0.5">
                              ★ Cover
                            </span>
                          </div>

                          {/* Piece Metadata */}
                          <div className="space-y-1.5 max-w-md">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="text-white font-serif text-lg leading-tight">{product.name}</h3>
                              <span className="text-[10px] font-mono bg-accent/15 text-accent px-2 py-0.5 rounded font-bold uppercase">
                                ID: MFK-{product.id}
                              </span>
                            </div>
                            <p className="text-xs text-accent/80 font-medium">
                              {categories.find(c => c.id === product.categoryId)?.label || product.categoryId}
                            </p>
                            {product.desc && (
                              <p className="text-xs text-white/50 line-clamp-2 leading-relaxed">
                                {product.desc}
                              </p>
                            )}

                            {/* MULTI-ANGLE THUMBNAILS STRIP */}
                            <div className="pt-2">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-[10px] uppercase tracking-wider text-white/40 font-semibold mr-1">
                                  {productImages.length} Angle{productImages.length === 1 ? '' : 's'}:
                                </span>
                                {productImages.map((angleImg: string, aIdx: number) => (
                                  <div 
                                    key={aIdx} 
                                    className={`relative group/angle w-9 h-12 rounded overflow-hidden border ${
                                      aIdx === 0 ? 'border-accent' : 'border-white/20'
                                    }`}
                                    title={`Angle #${aIdx + 1}`}
                                  >
                                    <img src={angleImg} alt={`Angle ${aIdx + 1}`} className="w-full h-full object-cover" />
                                    {/* Delete angle directly if > 1 angle */}
                                    {productImages.length > 1 && (
                                      <button
                                        type="button"
                                        onClick={() => handleQuickRemoveAngle(product, aIdx)}
                                        className="absolute inset-0 bg-red-900/80 text-white text-[9px] flex items-center justify-center opacity-0 group-hover/angle:opacity-100 transition-opacity font-bold"
                                        title="Click to remove this angle"
                                      >
                                        ✕
                                      </button>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Action Buttons */}
                        <div className="flex sm:flex-row lg:flex-col gap-2.5 w-full lg:w-36 shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-white/10">
                          <button 
                            onClick={() => handleEdit(product)} 
                            className={`text-xs uppercase tracking-widest px-4 py-2.5 transition flex-1 text-center font-bold ${
                              editingId === product.id 
                                ? 'bg-accent text-black shadow' 
                                : 'bg-white/10 text-white hover:bg-accent hover:text-black'
                            }`}
                          >
                            {editingId === product.id ? 'Editing Now' : 'Edit & Angles'}
                          </button>

                          <a
                            href={`/collection/${product.id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] uppercase tracking-widest text-white/60 hover:text-white px-3 py-2 border border-white/10 hover:border-white/30 text-center flex-1 transition"
                          >
                            View Live ↗
                          </a>

                          <button 
                            type="button"
                            disabled={deletingId === product.id}
                            onClick={() => handleDelete(product.id, product.name)} 
                            className="text-[10px] uppercase tracking-widest text-red-400 hover:text-red-200 px-3 py-2 bg-red-950/40 hover:bg-red-900/60 border border-red-900/40 flex-1 transition text-center font-semibold rounded-sm active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                          >
                            {deletingId === product.id ? 'Deleting...' : 'Delete Piece'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                  
                  {filteredProducts.length === 0 && (
                    <div className="text-white/50 text-sm py-12 text-center bg-[#111] border border-white/10 rounded space-y-3">
                      <p className="text-lg text-white/80">No pieces found matching the filter.</p>
                      <p className="text-xs text-white/40">
                        {searchTerm ? `No results for "${searchTerm}" in selected category.` : 'Category is currently empty.'}
                      </p>
                      <button
                        onClick={() => { setSelectedCategoryFilter('all'); setSearchTerm(''); }}
                        className="px-4 py-2 bg-accent text-black text-xs uppercase tracking-wider font-bold"
                      >
                        Reset All Filters
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
        </>)}

        {activeTab === 'inquiries' && (
           <div className="space-y-6">
             <div className="flex justify-between items-center border-b border-white/10 pb-4">
               <div>
                 <h2 className="text-2xl font-serif text-[#E8E0D0]">Custom Tailoring Consultations & Inquiries</h2>
                 <p className="text-xs text-white/50 mt-1">Direct custom tailoring leads submitted via the 7-Step Custom Experience</p>
               </div>
               <button onClick={fetchInquiries} className="px-4 py-2 border border-white/20 text-xs uppercase text-white hover:border-accent transition-colors">
                 Refresh Leads
               </button>
             </div>
             
             {loadingInquiries ? (
               <p className="text-accent italic">Loading inquiries...</p>
             ) : (
               <div className="grid grid-cols-1 gap-6">
                 {inquiries.slice().reverse().map((inquiry, idx) => {
                   const isCustomOrder = inquiry.occasion || inquiry.selectedCollection || inquiry.selectedFabric;
                   const clientName = inquiry.fullName || `${inquiry.firstName || ''} ${inquiry.lastName || ''}`.trim() || 'Valued Client';
                   const clientPhone = inquiry.phone || inquiry.whatsapp || inquiry.mobile || '';

                   return (
                     <div key={`inq-${idx}`} className="bg-[#111] border border-white/10 p-6 space-y-6 hover:border-accent/40 transition-colors relative">
                       
                       {/* Header Bar */}
                       <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-white/10 pb-4 gap-4">
                         <div>
                           <div className="flex items-center gap-3">
                             <h3 className="text-xl text-accent font-serif">{clientName}</h3>
                             {isCustomOrder && (
                               <span className="bg-accent text-black text-[9px] font-mono uppercase font-bold px-2 py-0.5 tracking-wider">
                                 Custom Tailoring Lead
                               </span>
                             )}
                             <span className="bg-white/10 text-white/70 text-[9px] font-mono uppercase px-2 py-0.5">
                               Status: {inquiry.leadStatus || 'New Enquiry'}
                             </span>
                           </div>

                           <p className="text-xs text-white/60 font-mono mt-1">
                             Email: <a href={`mailto:${inquiry.email}`} className="text-accent hover:underline">{inquiry.email}</a> 
                             {clientPhone && <> | Phone: <a href={`tel:${clientPhone}`} className="text-white/80">{clientPhone}</a></>}
                             {inquiry.city && <> | City: <span className="text-white/80">{inquiry.city}</span></>}
                           </p>
                         </div>

                         <div className="flex items-center gap-3">
                           {clientPhone && (
                             <a
                               href={`https://wa.me/${clientPhone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hello ${clientName}, this is MFKhan International Atelier contacting you regarding your ${inquiry.occasion || 'custom tailoring'} enquiry.`)}`}
                               target="_blank"
                               rel="noopener noreferrer"
                               className="px-3 py-1.5 bg-[#25D366]/20 border border-[#25D366]/50 text-white text-xs font-mono uppercase tracking-wider flex items-center gap-1.5 hover:bg-[#25D366]/30"
                             >
                               WhatsApp Client
                             </a>
                           )}
                           <span className="text-[10px] uppercase tracking-widest text-white/30 font-mono">
                             {new Date(inquiry.submissionDate || inquiry.timestamp || Date.now()).toLocaleString()}
                           </span>
                         </div>
                       </div>

                       {/* Tailoring Selections Summary */}
                       {isCustomOrder && (
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-black/60 p-4 border border-white/5 text-xs font-mono">
                           <div>
                             <span className="text-accent text-[9px] uppercase block">Occasion</span>
                             <span className="text-white font-serif text-sm">{inquiry.occasion || 'General Tailoring'}</span>
                           </div>
                           <div>
                             <span className="text-accent text-[9px] uppercase block">Collection Silhouette</span>
                             <span className="text-white font-serif text-sm">{inquiry.selectedCollection?.name || 'Custom Silhouette'}</span>
                           </div>
                           <div>
                             <span className="text-accent text-[9px] uppercase block">Chosen Fabric</span>
                             <span className="text-white font-serif text-sm truncate block">{inquiry.selectedFabric?.name || 'Selected Swatch'}</span>
                           </div>
                         </div>
                       )}

                       {/* Message or Special Notes */}
                       <div className="space-y-2">
                         <span className="text-[10px] uppercase tracking-widest text-white/40 font-mono">Client Message / Notes:</span>
                         <div className="bg-black/40 p-4 border border-white/5 text-xs font-mono text-white/80">
                           {inquiry.additionalNotes || inquiry.message || inquiry.interest || 'No additional notes provided.'}
                         </div>
                       </div>

                     </div>
                   );
                 })}

                 {inquiries.length === 0 && (
                   <p className="text-white/50 text-sm py-8 text-center bg-[#111] border border-white/5 font-mono">
                     No consultation leads found in the database.
                   </p>
                 )}
               </div>
             )}
            </div>
        )}

        {activeTab === 'blogs' && (
           <div className="space-y-16">
             {/* Add/Edit Blog Form */}
             <div className="bg-[#111] border border-white/10 p-8">
               <h2 className="text-2xl font-serif text-[#E8E0D0] mb-6">{editingBlogId ? 'Edit Journal Entry' : 'Post Journal Entry'}</h2>
               <form onSubmit={handleBlogSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div>
                   <label className="text-xs uppercase tracking-widest text-white/50 block mb-2">Title *</label>
                   <input required type="text" value={blogFormData.title} onChange={e => setBlogFormData({...blogFormData, title: e.target.value})} className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent" />
                 </div>
                 <div>
                   <label className="text-xs uppercase tracking-widest text-white/50 block mb-2">URL Slug *</label>
                   <input required type="text" value={blogFormData.slug} onChange={e => setBlogFormData({...blogFormData, slug: e.target.value})} placeholder="e.g. art-of-fine-tailoring" className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent lowercase" />
                 </div>
                 <div>
                   <label className="text-xs uppercase tracking-widest text-white/50 block mb-2">Category *</label>
                   <input required type="text" value={blogFormData.category} onChange={e => setBlogFormData({...blogFormData, category: e.target.value})} className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent" />
                 </div>
                 <div>
                   <label className="text-xs uppercase tracking-widest text-white/50 block mb-2">Publish Date *</label>
                   <input required type="date" value={blogFormData.date} onChange={e => setBlogFormData({...blogFormData, date: e.target.value})} className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent [color-scheme:dark]" />
                 </div>
                 <div className="md:col-span-2">
                   <label className="text-xs uppercase tracking-widest text-white/50 block mb-2">Short Excerpt *</label>
                   <textarea required rows={2} value={blogFormData.excerpt} onChange={e => setBlogFormData({...blogFormData, excerpt: e.target.value})} className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent resize-none" />
                 </div>
                 <div className="md:col-span-2">
                   <label className="text-xs uppercase tracking-widest text-white/50 block mb-2">Full Content (HTML allowed) *</label>
                   <textarea required rows={10} value={blogFormData.content} onChange={e => setBlogFormData({...blogFormData, content: e.target.value})} placeholder="<p>Write your article here...</p>" className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent font-mono text-sm" />
                 </div>
                 <div className="md:col-span-2">
                    <label className="text-xs uppercase tracking-widest text-white/50 block mb-2">Images (Max 2, 1:1 Square Auto-crop) *</label>
                    <input type="file" multiple accept="image/*" onChange={handleBlogMultipleImagesUpload} disabled={blogFormData.images.length >= 2} className="mb-4 block text-sm" />
                    {uploadProgress && <p className="text-accent animate-pulse mb-4">Uploading images...</p>}
                    <div className="flex gap-4 flex-wrap">
                      {blogFormData.images.map((img, idx) => (
                        <div key={idx} className="relative group">
                          <img src={img} alt={`Blog Image ${idx + 1}`} className="w-32 h-32 object-cover border border-white/10" />
                          <button type="button" onClick={() => removeBlogImage(idx)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] opacity-0 group-hover:opacity-100 transition-opacity z-10">✕</button>
                          {idx === 0 && <span className="absolute bottom-0 left-0 right-0 bg-accent text-black text-[8px] uppercase font-bold text-center py-1">Cover</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="md:col-span-2 flex justify-end gap-4 mt-4">
                    {editingBlogId && (
                      <button type="button" onClick={() => { setEditingBlogId(null); setBlogFormData({ title: '', slug: '', excerpt: '', content: '', category: 'Journal', date: new Date().toISOString().split('T')[0], images: [] }); }} className="px-6 py-3 border border-white/20 text-white">Cancel</button>
                    )}
                    <button type="submit" disabled={!!uploadProgress || blogFormData.images.length === 0} className="hero-btn-secondary">{editingBlogId ? 'Update Post' : 'Publish Post'}</button>
                  </div>
               </form>
             </div>

             {/* Existing Blogs List */}
             <div>
               <h2 className="text-2xl font-serif text-[#E8E0D0] border-b border-white/10 pb-4 mb-6">Published Entries</h2>
               {loadingBlogs ? <p className="text-accent italic">Loading journals...</p> : (
                 <div className="grid grid-cols-1 gap-4">
                   {blogs.map(blog => (
                     <div key={blog.id} className="bg-[#111] border border-white/5 p-4 flex flex-col md:flex-row gap-6 justify-between items-center hover:border-white/20">
                       <div className="flex gap-6 items-center w-full">
                         {((blog.images && blog.images.length > 0) || blog.image) && (
                            <img src={blog.images ? blog.images[0] : blog.image} className="w-16 h-16 object-cover bg-black" alt={blog.title} />
                          )}
                         <div>
                           <h3 className="text-white font-medium">{blog.title}</h3>
                           <p className="text-xs text-white/50">{new Date(blog.date).toLocaleDateString()} • {blog.category}</p>
                           <p className="text-[10px] text-accent mt-1 tracking-widest uppercase">Slug: /{blog.slug}</p>
                         </div>
                       </div>
                       <div className="flex gap-4 w-full md:w-auto">
                         <button onClick={() => { 
                            setEditingBlogId(blog.id); 
                            setBlogFormData({ ...blog, images: blog.images ? blog.images : (blog.image ? [blog.image] : []) }); 
                            window.scrollTo({ top: 0, behavior: 'smooth' }); 
                          }} className="text-xs uppercase tracking-widest text-[#E8E0D0] hover:text-white px-4 py-2 bg-white/5">Edit</button>
                         <button onClick={() => handleBlogDelete(blog.id)} className="text-xs uppercase tracking-widest text-red-400 hover:text-red-300 px-4 py-2 bg-white/5">Delete</button>
                       </div>
                     </div>
                   ))}
                   {blogs.length === 0 && <p className="text-white/50 py-8 text-center bg-[#111] border border-white/5">No journal entries found.</p>}
                 </div>
               )}
             </div>
           </div>
        )}

        {activeTab === 'measurements' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <div>
                <h2 className="text-2xl font-serif text-[#E8E0D0]">Custom Tailoring Measurement Submissions</h2>
                <p className="text-xs text-white/50 mt-1">Anatomical benchmarks submitted by users from the Atelier portal</p>
              </div>
              <button onClick={fetchMeasurements} className="px-4 py-2 border border-white/20 text-xs uppercase text-white hover:border-accent transition-colors">
                Refresh
              </button>
            </div>

            {loadingMeasurements ? (
              <p className="text-accent italic">Loading measurement profiles...</p>
            ) : measurements.length === 0 ? (
              <div className="bg-[#111] border border-white/5 p-12 text-center text-white/40 font-light">
                No custom measurement submissions yet. Submissions from the Anatomy of a Suit portal will appear here immediately.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {measurements.map(item => (
                  <div key={item.id} className="bg-[#111] border border-white/10 p-6 space-y-6 relative hover:border-accent/40 transition-colors">
                    {/* Top Bar: User Details */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-white/10 pb-4 gap-4">
                      <div>
                        <div className="flex items-center gap-3">
                          <h3 className="text-xl font-serif text-white">{item.fullName}</h3>
                          {item.orderId && <span className="bg-accent/20 text-accent text-[10px] uppercase font-mono px-2 py-0.5 border border-accent/30">Order: {item.orderId}</span>}
                        </div>
                        <p className="text-xs text-white/60 font-mono mt-1">
                          Email: <a href={`mailto:${item.email}`} className="text-accent hover:underline">{item.email}</a> | Mobile: <a href={`tel:${item.mobile}`} className="text-white/80">{item.mobile}</a>
                        </p>
                      </div>
                      <div className="flex items-center gap-4 self-end md:self-auto">
                        <span className="text-[10px] text-white/40 font-mono">Submitted: {item.submittedAt ? new Date(item.submittedAt).toLocaleString() : 'Recent'}</span>
                        <button onClick={() => handleDeleteMeasurement(item.id)} className="px-3 py-1 bg-red-950/40 hover:bg-red-900 border border-red-500/30 text-red-300 text-xs transition-colors">
                          Delete
                        </button>
                      </div>
                    </div>

                    {/* Dimensions Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
                      {/* Jacket */}
                      <div className="bg-black/50 p-4 border border-white/5 space-y-3">
                        <h4 className="text-accent text-[10px] uppercase tracking-widest font-mono border-b border-white/5 pb-2">Men&apos;s Jacket Dimensions (cm)</h4>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                          <div><span className="text-white/40 block">Length</span><span className="text-white font-bold">{item.jacketLength || '-'} cm</span></div>
                          <div><span className="text-white/40 block">Shoulder</span><span className="text-white font-bold">{item.jacketShoulder || '-'} cm</span></div>
                          <div><span className="text-white/40 block">Chest</span><span className="text-white font-bold">{item.jacketChest || '-'} cm</span></div>
                          <div><span className="text-white/40 block">Sleeves</span><span className="text-white font-bold">{item.jacketSleeves || '-'} cm</span></div>
                          <div><span className="text-white/40 block">Stomach</span><span className="text-white font-bold">{item.jacketStomach || '-'} cm</span></div>
                          <div><span className="text-white/40 block">Hip</span><span className="text-white font-bold">{item.jacketHip || '-'} cm</span></div>
                          <div className="col-span-2 sm:col-span-2"><span className="text-white/40 block">Total Suit Length</span><span className="text-accent font-bold">{item.jacketSuitLength || '-'} cm</span></div>
                        </div>
                      </div>

                      {/* Pants */}
                      <div className="bg-black/50 p-4 border border-white/5 space-y-3">
                        <h4 className="text-accent text-[10px] uppercase tracking-widest font-mono border-b border-white/5 pb-2">Men&apos;s Pants Dimensions (cm)</h4>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                          <div><span className="text-white/40 block">Waist</span><span className="text-white font-bold">{item.pantsWaist || '-'} cm</span></div>
                          <div><span className="text-white/40 block">Hips</span><span className="text-white font-bold">{item.pantsHips || '-'} cm</span></div>
                          <div><span className="text-white/40 block">Knee</span><span className="text-white font-bold">{item.pantsKnee || '-'} cm</span></div>
                          <div><span className="text-white/40 block">Thigh</span><span className="text-white font-bold">{item.pantsThigh || '-'} cm</span></div>
                          <div><span className="text-white/40 block">Bottom</span><span className="text-white font-bold">{item.pantsBottom || '-'} cm</span></div>
                          <div><span className="text-white/40 block">Rise</span><span className="text-white font-bold">{item.pantsRise || '-'} cm</span></div>
                          <div className="col-span-2 sm:col-span-2"><span className="text-white/40 block">Total Pant Length</span><span className="text-accent font-bold">{item.pantsLength || '-'} cm</span></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── CATEGORY COVERS MANAGEMENT TAB ── */}
        {activeTab === 'categories' && (
          <div className="space-y-8">
            {/* Category Header & Filters */}
            <div className="bg-[#111] border border-white/10 p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl font-serif text-white flex items-center gap-3">
                  <span>📸 Category Covers &amp; Showcase Thumbnails</span>
                </h2>
                <p className="text-xs text-white/50 mt-1 max-w-2xl">
                  Easily update the high-resolution cover photos, hub preview cards, titles, and subheadings for every category across the website.
                </p>
              </div>

              {/* Section Filter Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { id: 'all', label: 'All Categories' },
                  { id: 'wedding', label: 'Wedding Wear' },
                  { id: 'formals', label: 'Formal Wear' },
                  { id: 'custom', label: 'Fine Tailoring' }
                ].map(filter => (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setCategorySectionFilter(filter.id as any)}
                    className={`px-3 py-1.5 text-[10px] uppercase tracking-widest font-semibold transition-colors rounded-sm ${
                      categorySectionFilter === filter.id 
                        ? 'bg-accent text-black font-bold' 
                        : 'bg-black/40 text-white/60 border border-white/10 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Grid */}
            {loadingCategoryCovers ? (
              <div className="text-center py-20">
                <p className="text-accent tracking-widest uppercase text-xs animate-pulse">Loading Category Configurations...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categoryCovers
                  .filter(cat => categorySectionFilter === 'all' || cat.section === categorySectionFilter)
                  .map((cat) => (
                    <div 
                      key={cat.id} 
                      className="bg-[#111] border border-white/10 rounded-xl overflow-hidden group hover:border-accent/60 transition-all duration-300 flex flex-col justify-between shadow-lg"
                    >
                      {/* Image Thumbnail & Overlay */}
                      <div className="relative aspect-[3/4.2] w-full bg-black overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img 
                          src={cat.coverImage || cat.hubImage || '/placeholder.png'} 
                          alt={cat.title} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a09] via-black/20 to-transparent" />
                        
                        {/* Section & Badge Pills */}
                        <div className="absolute top-4 inset-x-4 flex justify-between items-center pointer-events-none">
                          <span className="px-2.5 py-1 bg-black/70 backdrop-blur-md border border-white/15 text-[9px] uppercase tracking-widest text-accent font-semibold rounded">
                            {cat.sectionLabel || cat.section}
                          </span>
                          {cat.badge && (
                            <span className="px-2.5 py-1 bg-accent text-black text-[9px] uppercase tracking-widest font-bold rounded shadow-md">
                              {cat.badge}
                            </span>
                          )}
                        </div>

                        {/* Text Overlay */}
                        <div className="absolute bottom-4 inset-x-4 space-y-1 text-center">
                          <h3 className="text-lg font-serif text-[#E8E0D0] font-light">
                            {cat.title}
                          </h3>
                        </div>
                      </div>

                      {/* Card Details & Actions */}
                      <div className="p-5 space-y-4 border-t border-white/5 bg-[#141414]">
                        <div className="flex items-center justify-between text-xs text-white/50 font-mono">
                          <span className="truncate max-w-[180px]">{cat.href}</span>
                          <span className="px-2 py-0.5 bg-white/5 text-white/80 rounded text-[10px]">
                            {cat.productCount !== undefined ? `${cat.productCount} Pieces` : 'Active'}
                          </span>
                        </div>

                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingCategory(cat);
                              setCategoryForm({
                                id: cat.id,
                                title: cat.title || '',
                                subtitle: cat.subtitle || '',
                                badge: cat.badge || '',
                                coverImage: cat.coverImage || '',
                                hubImage: cat.hubImage || cat.coverImage || '',
                                desc: cat.desc || ''
                              });
                              setCategoryCustomUrl('');
                            }}
                            className="flex-1 py-2.5 bg-accent text-black text-xs uppercase tracking-widest font-bold hover:bg-white transition-colors text-center cursor-pointer rounded-sm shadow"
                          >
                            Edit Category Cover
                          </button>
                          <a
                            href={cat.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-2.5 bg-black/60 border border-white/20 text-white/70 hover:text-white hover:border-white/40 text-xs flex items-center justify-center rounded-sm transition-colors"
                            title="Preview Live Page"
                          >
                            ↗
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            )}

            {/* ── EDIT CATEGORY MODAL / DRAWER ── */}
            {editingCategory && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
                <div className="bg-[#111] border border-accent/40 rounded-2xl w-full max-w-4xl p-6 md:p-8 space-y-6 shadow-[0_0_50px_rgba(0,0,0,0.8)] relative max-h-[90vh] overflow-y-auto">
                  
                  {/* Modal Header */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.25em] text-accent font-bold block">
                        Edit Category Showcase
                      </span>
                      <h3 className="text-2xl font-serif text-white mt-0.5">
                        {editingCategory.title}
                      </h3>
                      <p className="text-xs text-white/40 font-mono mt-0.5">
                        Route: {editingCategory.href} (ID: {editingCategory.id})
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEditingCategory(null)}
                      className="text-white/40 hover:text-white p-2 text-lg font-mono transition-colors"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Modal Content Grid */}
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    if (!categoryForm.id) return;
                    setIsCategorySaving(true);
                    try {
                      const finalCover = categoryCustomUrl.trim() || categoryForm.coverImage;
                      const payload = {
                        ...categoryForm,
                        coverImage: finalCover,
                        hubImage: categoryCustomUrl.trim() || categoryForm.hubImage || finalCover
                      };

                      const res = await fetch('/api/categories', {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload)
                      });
                      if (res.ok) {
                        await fetchCategoryCovers();
                        setEditingCategory(null);
                        setCategoryCustomUrl('');
                        if (typeof window !== 'undefined') {
                          window.dispatchEvent(new CustomEvent('categories-updated'));
                        }
                        alert("Category cover updated and saved successfully!");
                      } else {
                        const err = await res.json().catch(() => ({}));
                        alert(err.error || "Failed to save category cover.");
                      }
                    } catch (err) {
                      console.error("Save error:", err);
                      alert("Error saving category cover. Please check your network connection.");
                    }
                    setIsCategorySaving(false);
                  }} className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    
                    {/* Left Column: Live Card Preview */}
                    <div className="md:col-span-5 space-y-3">
                      <label className="text-[10px] uppercase tracking-widest text-accent font-semibold block">
                        Live Preview (How it appears to visitors)
                      </label>
                      <div className="relative aspect-[3/4.4] w-full rounded-2xl overflow-hidden border border-accent/40 shadow-2xl bg-black">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img 
                          src={categoryForm.coverImage || '/placeholder.png'} 
                          alt="Category Preview" 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                        
                        {categoryForm.badge && (
                          <span className="absolute top-4 right-4 px-2.5 py-1 bg-accent text-black text-[9px] uppercase tracking-widest font-bold rounded shadow-md">
                            {categoryForm.badge}
                          </span>
                        )}

                        <div className="absolute bottom-5 inset-x-4 text-center space-y-1">
                          <h4 className="text-xl font-serif text-[#E8E0D0] leading-snug">
                            {categoryForm.title || 'Category Title'}
                          </h4>
                        </div>
                      </div>
                    </div>

                    {/* Right Column: Edit Inputs */}
                    <div className="md:col-span-7 space-y-5">
                      
                      {/* Image Upload Zone */}
                      <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-white/70 font-semibold block">
                          Upload New Cover Photo *
                        </label>
                        <div 
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={async (e) => {
                            e.preventDefault();
                            if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                              const file = e.dataTransfer.files[0];
                              setCategoryUploadProgress(true);
                              try {
                                const compressed = await compressImageIfNeeded(file, 2048, 0.92);
                                const upFormData = new FormData();
                                upFormData.append('file', compressed);
                                upFormData.append('folder', 'mfk-category-covers');
                                const res = await fetch('/api/upload', { method: 'POST', body: upFormData });
                                if (res.ok) {
                                  const data = await res.json();
                                  if (data.url) {
                                    setCategoryForm(prev => ({ ...prev, coverImage: data.url, hubImage: data.url }));
                                  }
                                }
                              } catch (err) {
                                console.error(err);
                              }
                              setCategoryUploadProgress(false);
                            }
                          }}
                          onClick={() => categoryFileInputRef.current?.click()}
                          className="border-2 border-dashed border-accent/40 hover:border-accent p-6 text-center rounded-xl bg-black/40 cursor-pointer transition-colors space-y-2 group"
                        >
                          <input 
                            type="file" 
                            ref={categoryFileInputRef} 
                            accept="image/*" 
                            className="hidden" 
                            onChange={async (e) => {
                              if (e.target.files && e.target.files.length > 0) {
                                const file = e.target.files[0];
                                setCategoryUploadProgress(true);
                                try {
                                  const compressed = await compressImageIfNeeded(file, 2048, 0.92);
                                  const upFormData = new FormData();
                                  upFormData.append('file', compressed);
                                  upFormData.append('folder', 'mfk-category-covers');
                                  const res = await fetch('/api/upload', { method: 'POST', body: upFormData });
                                  if (res.ok) {
                                    const data = await res.json();
                                    if (data.url) {
                                      setCategoryForm(prev => ({ ...prev, coverImage: data.url, hubImage: data.url }));
                                    }
                                  }
                                } catch (err) {
                                  console.error(err);
                                }
                                setCategoryUploadProgress(false);
                              }
                            }}
                          />
                          <p className="text-xs text-white font-medium group-hover:text-accent transition-colors">
                            {categoryUploadProgress ? '⏳ Uploading & Optimizing Image...' : '📁 Click to Browse or Drag & Drop Cover Photo Here'}
                          </p>
                          <p className="text-[10px] text-white/40">
                            Supports high-res JPEG, PNG, WebP (auto-optimized to 95% quality)
                          </p>
                        </div>
                      </div>

                      {/* Custom Image Path / URL Option */}
                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase tracking-widest text-white/50 block">
                          Or Enter Asset Path / Image URL
                        </label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={categoryCustomUrl}
                            onChange={(e) => setCategoryCustomUrl(e.target.value)}
                            placeholder="e.g. /images/indo-western-cover.jpg"
                            className="flex-1 bg-black border border-white/20 text-white p-2.5 text-xs outline-none focus:border-accent font-mono"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              if (!categoryCustomUrl.trim()) return;
                              setCategoryForm(prev => ({
                                ...prev,
                                coverImage: categoryCustomUrl.trim(),
                                hubImage: categoryCustomUrl.trim()
                              }));
                              setCategoryCustomUrl('');
                            }}
                            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-xs uppercase tracking-wider transition-colors"
                          >
                            Apply
                          </button>
                        </div>
                      </div>

                      {/* Title & Badge */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="sm:col-span-2 space-y-1">
                          <label className="text-xs uppercase tracking-widest text-white/60 block">Category Title *</label>
                          <input 
                            type="text" 
                            required
                            value={categoryForm.title} 
                            onChange={(e) => setCategoryForm({...categoryForm, title: e.target.value})}
                            className="w-full bg-black border border-white/20 text-white p-2.5 text-xs outline-none focus:border-accent font-medium"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs uppercase tracking-widest text-white/60 block">Badge Label</label>
                          <input 
                            type="text" 
                            value={categoryForm.badge} 
                            onChange={(e) => setCategoryForm({...categoryForm, badge: e.target.value})}
                            placeholder="e.g. Premium, Fusion"
                            className="w-full bg-black border border-white/20 text-white p-2.5 text-xs outline-none focus:border-accent font-medium"
                          />
                        </div>
                      </div>

                      {/* Tagline / Subtitle */}
                      <div className="space-y-1">
                        <label className="text-xs uppercase tracking-widest text-white/60 block">Subtitle / Tagline</label>
                        <input 
                          type="text" 
                          value={categoryForm.subtitle} 
                          onChange={(e) => setCategoryForm({...categoryForm, subtitle: e.target.value})}
                          placeholder="e.g. Impeccable modern tailoring for the contemporary groom."
                          className="w-full bg-black border border-white/20 text-white p-2.5 text-xs outline-none focus:border-accent italic font-serif"
                        />
                      </div>

                      {/* Short Description */}
                      <div className="space-y-1">
                        <label className="text-xs uppercase tracking-widest text-white/60 block">Story / Description</label>
                        <textarea 
                          rows={3}
                          value={categoryForm.desc} 
                          onChange={(e) => setCategoryForm({...categoryForm, desc: e.target.value})}
                          placeholder="Description displayed on category pages..."
                          className="w-full bg-black border border-white/20 text-white p-2.5 text-xs outline-none focus:border-accent leading-relaxed"
                        />
                      </div>

                      {/* Modal Action Buttons */}
                      <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                        <button
                          type="button"
                          onClick={() => setEditingCategory(null)}
                          className="px-5 py-2.5 border border-white/20 text-white/70 hover:text-white hover:border-white/40 text-xs uppercase tracking-widest transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={isCategorySaving || categoryUploadProgress}
                          className="px-8 py-2.5 bg-accent text-black text-xs uppercase tracking-widest font-bold hover:bg-white transition-colors cursor-pointer disabled:opacity-50"
                        >
                          {isCategorySaving ? 'Saving Changes...' : 'Save Category Changes'}
                        </button>
                      </div>

                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════════════════ */}
        {/* 🧵 FABRIC COLLECTIONS TAB                                          */}
        {/* ═══════════════════════════════════════════════════════════════════ */}
        {activeTab === 'fabrics' && (
          <div className="space-y-8">
            {/* Header & Quick Action */}
            <div className="bg-[#111] border border-white/10 p-6 md:p-8 rounded-xl shadow-lg">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs uppercase tracking-[0.25em] text-accent font-bold">
                      Custom Tailoring Funnel
                    </span>
                    <span className="px-2 py-0.5 bg-accent/10 border border-accent/20 text-accent text-[10px] font-mono rounded">
                      Step 2: Fabric Selection
                    </span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-serif text-white mt-1">
                    Fabric Swatches &amp; Materials Library
                  </h2>
                  <p className="text-xs md:text-sm text-white/50 mt-1 max-w-2xl leading-relaxed">
                    Manage the authentic mills (Cavalero, Canetti, J.Hampstead, Raymond Luxury, Banarasi Silks), GSM weights, and textures displayed to customers when designing custom Suits, Tuxedos, Royal Sherwanis, Indo-Western, and Bandhgalas.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={handleOpenAddFabric}
                    className="px-6 py-3 bg-accent text-black font-bold text-xs uppercase tracking-widest hover:bg-white transition-all shadow-md flex items-center gap-2 rounded-sm cursor-pointer"
                  >
                    <span>+</span>
                    <span>Add New Fabric Swatch</span>
                  </button>
                </div>
              </div>

              {/* Metrics Summary Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/10">
                <div className="bg-black/50 border border-white/5 p-3 rounded">
                  <span className="text-[10px] uppercase tracking-wider text-white/40 block">Total Fabrics</span>
                  <span className="text-xl font-serif text-white font-bold">{fabrics.length}</span>
                </div>
                <div className="bg-black/50 border border-white/5 p-3 rounded">
                  <span className="text-[10px] uppercase tracking-wider text-white/40 block">Suiting &amp; Tuxedos</span>
                  <span className="text-xl font-serif text-accent font-bold">
                    {fabrics.filter(f => f.collection === 'suiting').length}
                  </span>
                </div>
                <div className="bg-black/50 border border-white/5 p-3 rounded">
                  <span className="text-[10px] uppercase tracking-wider text-white/40 block">Royal Ethnic Wear</span>
                  <span className="text-xl font-serif text-amber-200 font-bold">
                    {fabrics.filter(f => f.collection === 'ethnic').length}
                  </span>
                </div>
                <div className="bg-black/50 border border-white/5 p-3 rounded">
                  <span className="text-[10px] uppercase tracking-wider text-white/40 block">In-Stock Swatches</span>
                  <span className="text-xl font-serif text-emerald-400 font-bold">
                    {fabrics.filter(f => f.availability === 'In Stock').length}
                  </span>
                </div>
              </div>
            </div>

            {/* Filter Controls Bar */}
            <div className="bg-[#141414] border border-white/10 p-5 rounded-xl space-y-4">
              <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
                
                {/* Search Bar */}
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={fabricSearchTerm}
                    onChange={(e) => setFabricSearchTerm(e.target.value)}
                    placeholder="Search fabrics by name, ref code (e.g. ST-CAV-140), mill origin, composition..."
                    className="w-full bg-black border border-white/20 text-white pl-4 pr-10 py-2.5 text-xs outline-none focus:border-accent font-medium rounded-sm"
                  />
                  {fabricSearchTerm && (
                    <button
                      onClick={() => setFabricSearchTerm('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white text-xs"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* Collection Filter Buttons */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
                  <button
                    onClick={() => setFabricCollectionFilter('all')}
                    className={`px-3.5 py-2 text-xs uppercase tracking-wider font-semibold rounded-sm transition-colors whitespace-nowrap ${
                      fabricCollectionFilter === 'all'
                        ? 'bg-accent text-black'
                        : 'bg-black/60 border border-white/10 text-white/60 hover:text-white'
                    }`}
                  >
                    All Collections ({fabrics.length})
                  </button>
                  <button
                    onClick={() => setFabricCollectionFilter('suiting')}
                    className={`px-3.5 py-2 text-xs uppercase tracking-wider font-semibold rounded-sm transition-colors whitespace-nowrap ${
                      fabricCollectionFilter === 'suiting'
                        ? 'bg-accent text-black'
                        : 'bg-black/60 border border-white/10 text-white/60 hover:text-white'
                    }`}
                  >
                    Suiting &amp; Tuxedos ({fabrics.filter(f => f.collection === 'suiting').length})
                  </button>
                  <button
                    onClick={() => setFabricCollectionFilter('ethnic')}
                    className={`px-3.5 py-2 text-xs uppercase tracking-wider font-semibold rounded-sm transition-colors whitespace-nowrap ${
                      fabricCollectionFilter === 'ethnic'
                        ? 'bg-accent text-black'
                        : 'bg-black/60 border border-white/10 text-white/60 hover:text-white'
                    }`}
                  >
                    Royal Ethnic ({fabrics.filter(f => f.collection === 'ethnic').length})
                  </button>
                </div>
              </div>

              {/* Silhouette Compatibility Filter Row */}
              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-white/5 text-xs">
                <span className="text-white/40 uppercase tracking-wider text-[10px] mr-1">Silhouette Filter:</span>
                {[
                  { id: 'all', label: 'All Silhouettes' },
                  { id: 'suit', label: 'Two-Piece Suit' },
                  { id: 'tuxedo', label: 'Tuxedo' },
                  { id: 'three-piece', label: 'Three-Piece' },
                  { id: 'double-breasted', label: 'Double-Breasted' },
                  { id: 'sherwani', label: 'Custom Sherwani' },
                  { id: 'indo-western', label: 'Indo-Western' },
                  { id: 'bandhgala', label: 'Bandhgala / Jodhpuri' },
                ].map(sil => (
                  <button
                    key={sil.id}
                    onClick={() => setFabricSilhouetteFilter(sil.id)}
                    className={`px-2.5 py-1 text-[11px] rounded transition-all ${
                      fabricSilhouetteFilter === sil.id
                        ? 'bg-white/20 text-white font-bold border border-white/30'
                        : 'bg-black/40 text-white/50 border border-white/5 hover:text-white/80'
                    }`}
                  >
                    {sil.label}
                  </button>
                ))}

                {(fabricSearchTerm || fabricCollectionFilter !== 'all' || fabricSilhouetteFilter !== 'all') && (
                  <button
                    onClick={() => {
                      setFabricSearchTerm('');
                      setFabricCollectionFilter('all');
                      setFabricSilhouetteFilter('all');
                    }}
                    className="ml-auto text-[11px] text-accent hover:underline"
                  >
                    Reset Filters
                  </button>
                )}
              </div>
            </div>

            {/* Fabrics Grid Listing */}
            {loadingFabrics ? (
              <div className="py-20 text-center text-white/40">
                <div className="inline-block w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin mb-3"></div>
                <p className="text-xs uppercase tracking-widest">Loading fabric swatches...</p>
              </div>
            ) : filteredFabrics.length === 0 ? (
              <div className="py-20 text-center bg-[#111] border border-white/10 rounded-xl p-8">
                <p className="text-lg font-serif text-white/80 mb-2">No fabric swatches matched your criteria</p>
                <p className="text-xs text-white/40 mb-6">Try clearing search terms or changing silhouette filters.</p>
                <button
                  onClick={() => {
                    setFabricSearchTerm('');
                    setFabricCollectionFilter('all');
                    setFabricSilhouetteFilter('all');
                  }}
                  className="px-5 py-2 bg-accent text-black text-xs uppercase tracking-widest font-bold hover:bg-white transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-white/40 font-mono px-1">
                  <span>Showing {filteredFabrics.length} of {fabrics.length} fabric swatches</span>
                  <span>Interactive 5-Step Custom Funnel Ready</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredFabrics.map((fabric) => (
                    <div
                      key={fabric.id}
                      className="bg-[#121212] border border-white/10 rounded-xl overflow-hidden hover:border-accent/40 transition-all duration-300 flex flex-col group shadow-lg"
                    >
                      {/* Swatch Image Area */}
                      <div className="relative aspect-[4/3] bg-[#1a1a1a] overflow-hidden">
                        <img
                          src={fabric.image || '/images/placeholder.jpg'}
                          alt={fabric.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = '/images/placeholder.jpg';
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                        {/* Top Badges */}
                        <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                          <span className="px-2 py-0.5 bg-black/80 backdrop-blur-sm border border-accent/40 text-accent font-mono text-[10px] uppercase font-bold tracking-wider rounded">
                            {fabric.refCode || 'MFK-FAB'}
                          </span>
                          <span className={`px-2 py-0.5 text-[9px] uppercase font-bold tracking-widest rounded ${
                            fabric.availability === 'In Stock'
                              ? 'bg-emerald-950/90 text-emerald-300 border border-emerald-500/40'
                              : 'bg-amber-950/90 text-amber-300 border border-amber-500/40'
                          }`}>
                            {fabric.availability || 'In Stock'}
                          </span>
                        </div>

                        {/* Collection Pill bottom left */}
                        <div className="absolute bottom-3 left-3">
                          <span className="px-2 py-0.5 bg-black/85 text-white/90 text-[10px] uppercase tracking-wider font-semibold rounded backdrop-blur-sm border border-white/10">
                            {fabric.collection === 'suiting' ? '👔 Suiting' : '👑 Ethnic'}
                          </span>
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                        <div>
                          <div className="text-[10px] uppercase tracking-widest text-accent/80 font-bold mb-1">
                            {fabric.subCategory || 'Fine Tailoring Material'}
                          </div>
                          <h3 className="text-sm font-serif font-semibold text-white group-hover:text-accent transition-colors line-clamp-2">
                            {fabric.name}
                          </h3>
                        </div>

                        {/* Attribute Specs */}
                        <div className="space-y-1.5 text-[11px] text-white/60 pt-2 border-t border-white/5">
                          {fabric.composition && (
                            <div className="flex items-start gap-1.5">
                              <span className="text-white/30 text-[10px] uppercase w-12 shrink-0">Cloth:</span>
                              <span className="text-white/80 line-clamp-1">{fabric.composition}</span>
                            </div>
                          )}
                          {fabric.origin && (
                            <div className="flex items-start gap-1.5">
                              <span className="text-white/30 text-[10px] uppercase w-12 shrink-0">Origin:</span>
                              <span className="text-white/80">{fabric.origin}</span>
                            </div>
                          )}
                          {fabric.weight && (
                            <div className="flex items-start gap-1.5">
                              <span className="text-white/30 text-[10px] uppercase w-12 shrink-0">Weight:</span>
                              <span className="text-white/80">{fabric.weight}</span>
                            </div>
                          )}
                        </div>

                        {/* Compatible Silhouettes Tags */}
                        {fabric.compatibleSilhouettes && fabric.compatibleSilhouettes.length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-2 border-t border-white/5">
                            {fabric.compatibleSilhouettes.slice(0, 4).map((sil: string) => (
                              <span
                                key={sil}
                                className="px-1.5 py-0.5 bg-white/5 text-white/50 text-[9px] uppercase tracking-wider rounded font-mono"
                              >
                                {sil}
                              </span>
                            ))}
                            {fabric.compatibleSilhouettes.length > 4 && (
                              <span className="px-1.5 py-0.5 bg-white/5 text-white/30 text-[9px] rounded font-mono">
                                +{fabric.compatibleSilhouettes.length - 4}
                              </span>
                            )}
                          </div>
                        )}

                        {/* Actions */}
                        <div className="flex items-center gap-2 pt-3 border-t border-white/10">
                          <button
                            type="button"
                            onClick={() => handleOpenEditFabric(fabric)}
                            className="flex-1 py-2 bg-accent text-black text-xs uppercase tracking-widest font-bold hover:bg-white transition-colors rounded-sm cursor-pointer shadow-sm text-center"
                          >
                            Edit Swatch
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteFabric(fabric.id, fabric.name)}
                            className="px-3 py-2 bg-red-950/30 border border-red-500/20 text-red-400 hover:bg-red-900/50 hover:border-red-500/50 text-xs transition-colors rounded-sm cursor-pointer"
                            title="Delete fabric swatch"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ── ADD / EDIT FABRIC MODAL ── */}
            {(isCreatingFabric || editingFabric) && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
                <div className="bg-[#111] border border-accent/40 rounded-2xl w-full max-w-4xl p-6 md:p-8 space-y-6 shadow-[0_0_50px_rgba(0,0,0,0.8)] relative max-h-[90vh] overflow-y-auto">
                  
                  {/* Modal Header */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.25em] text-accent font-bold block">
                        {isCreatingFabric ? 'New Custom Tailoring Material' : 'Edit Material Specification'}
                      </span>
                      <h3 className="text-2xl font-serif text-white mt-0.5">
                        {isCreatingFabric ? 'Add Fabric Swatch' : fabricForm.name || 'Edit Swatch'}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setIsCreatingFabric(false);
                        setEditingFabric(null);
                      }}
                      className="text-white/50 hover:text-white p-2 text-xl font-mono cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Modal Form Body */}
                  <form onSubmit={handleSaveFabric} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                      {/* Left Column: Image, SKU, Collection, SubCategory */}
                      <div className="space-y-5">
                        
                        {/* Swatch Image Preview & Upload */}
                        <div className="space-y-2">
                          <label className="text-xs uppercase tracking-widest text-white/70 block font-semibold">
                            Fabric Swatch Image <span className="text-accent">*</span>
                          </label>

                          <div className="relative aspect-[4/3] bg-black border border-white/20 rounded-lg overflow-hidden flex items-center justify-center group">
                            {fabricForm.image ? (
                              <img
                                src={fabricForm.image}
                                alt="Swatch Preview"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="text-center p-4 text-white/30 text-xs">
                                <span className="block text-2xl mb-1">🧵</span>
                                No swatch image selected
                              </div>
                            )}

                            {fabricUploadProgress && (
                              <div className="absolute inset-0 bg-black/80 flex items-center justify-center gap-2 text-accent text-xs font-mono">
                                <span className="animate-spin inline-block w-4 h-4 border-2 border-accent border-t-transparent rounded-full" />
                                Uploading Swatch...
                              </div>
                            )}
                          </div>

                          {/* Upload Buttons / Custom URL */}
                          <div className="flex gap-2">
                            <input
                              type="file"
                              ref={fabricFileInputRef}
                              accept="image/*"
                              onChange={handleFabricImageUpload}
                              className="hidden"
                            />
                            <button
                              type="button"
                              onClick={() => fabricFileInputRef.current?.click()}
                              disabled={fabricUploadProgress}
                              className="flex-1 py-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs uppercase tracking-wider font-semibold rounded-sm transition-colors cursor-pointer"
                            >
                              Upload Image File
                            </button>
                          </div>

                          <div className="space-y-1 pt-1">
                            <input
                              type="text"
                              value={fabricForm.image}
                              onChange={(e) => setFabricForm({ ...fabricForm, image: e.target.value })}
                              placeholder="Or paste relative / absolute image URL"
                              className="w-full bg-black border border-white/20 text-white p-2 text-xs font-mono outline-none focus:border-accent"
                            />
                          </div>
                        </div>

                        {/* Ref Code & Stock Status */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-xs uppercase tracking-widest text-white/60 block">
                              Ref Code / SKU <span className="text-accent">*</span>
                            </label>
                            <input
                              type="text"
                              required
                              value={fabricForm.refCode}
                              onChange={(e) => setFabricForm({ ...fabricForm, refCode: e.target.value })}
                              placeholder="e.g. ST-CAV-140"
                              className="w-full bg-black border border-white/20 text-white p-2.5 text-xs outline-none focus:border-accent font-mono uppercase"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-xs uppercase tracking-widest text-white/60 block">Stock Availability</label>
                            <select
                              value={fabricForm.availability}
                              onChange={(e: any) => setFabricForm({ ...fabricForm, availability: e.target.value })}
                              className="w-full bg-black border border-white/20 text-white p-2.5 text-xs outline-none focus:border-accent"
                            >
                              <option value="In Stock">In Stock</option>
                              <option value="Limited Edition">Limited Edition</option>
                              <option value="Reserve">Reserve Mill Batch</option>
                            </select>
                          </div>
                        </div>

                        {/* Collection Category & Occasion */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-xs uppercase tracking-widest text-white/60 block">Collection Pillar</label>
                            <select
                              value={fabricForm.collection}
                              onChange={(e: any) => {
                                const newCol = e.target.value;
                                setFabricForm({
                                  ...fabricForm,
                                  collection: newCol,
                                  compatibleSilhouettes: newCol === 'ethnic'
                                    ? ['sherwani', 'indo-western', 'bandhgala']
                                    : ['suit', 'tuxedo', 'three-piece', 'double-breasted']
                                });
                              }}
                              className="w-full bg-black border border-white/20 text-white p-2.5 text-xs outline-none focus:border-accent font-semibold"
                            >
                              <option value="suiting">Suits &amp; Tuxedos</option>
                              <option value="ethnic">Royal Ethnic Wear</option>
                            </select>
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs uppercase tracking-widest text-white/60 block">Occasion Suitability</label>
                            <select
                              value={fabricForm.suitingOccasion}
                              onChange={(e: any) => setFabricForm({ ...fabricForm, suitingOccasion: e.target.value })}
                              className="w-full bg-black border border-white/20 text-white p-2.5 text-xs outline-none focus:border-accent"
                            >
                              <option value="both">Both (All-Occasion)</option>
                              <option value="formal">Formal &amp; Boardroom</option>
                              <option value="party">Evening &amp; Gala</option>
                            </select>
                          </div>
                        </div>

                        {/* Sub Category */}
                        <div className="space-y-1">
                          <label className="text-xs uppercase tracking-widest text-white/60 block">Fabric Sub-Category</label>
                          <input
                            type="text"
                            value={fabricForm.subCategory}
                            onChange={(e) => setFabricForm({ ...fabricForm, subCategory: e.target.value })}
                            placeholder="e.g. Italian Structured Wools, Royal Velvet, Heritage Silk"
                            className="w-full bg-black border border-white/20 text-white p-2.5 text-xs outline-none focus:border-accent"
                          />
                        </div>

                      </div>

                      {/* Right Column: Name, Composition, Specs, Compatible Silhouettes */}
                      <div className="space-y-5">
                        
                        {/* Fabric Title */}
                        <div className="space-y-1">
                          <label className="text-xs uppercase tracking-widest text-white/70 block font-semibold">
                            Fabric Title / Name <span className="text-accent">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={fabricForm.name}
                            onChange={(e) => setFabricForm({ ...fabricForm, name: e.target.value })}
                            placeholder="e.g. CAVALERO ITALY SUPER 140s GLEN CHECK"
                            className="w-full bg-black border border-white/20 text-white p-2.5 text-xs outline-none focus:border-accent font-serif uppercase tracking-wider"
                          />
                        </div>

                        {/* Composition & Origin */}
                        <div className="space-y-1">
                          <label className="text-xs uppercase tracking-widest text-white/60 block">Composition &amp; Mill</label>
                          <input
                            type="text"
                            value={fabricForm.composition}
                            onChange={(e) => setFabricForm({ ...fabricForm, composition: e.target.value })}
                            placeholder="e.g. 100% Super 140s Extra Fine Australian Wool by Cavalero Italy"
                            className="w-full bg-black border border-white/20 text-white p-2.5 text-xs outline-none focus:border-accent"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="text-xs uppercase tracking-widest text-white/60 block">Mill Origin</label>
                            <input
                              type="text"
                              value={fabricForm.origin}
                              onChange={(e) => setFabricForm({ ...fabricForm, origin: e.target.value })}
                              placeholder="e.g. Biella, Italy / England"
                              className="w-full bg-black border border-white/20 text-white p-2.5 text-xs outline-none focus:border-accent"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs uppercase tracking-widest text-white/60 block">GSM / Weight</label>
                            <input
                              type="text"
                              value={fabricForm.weight}
                              onChange={(e) => setFabricForm({ ...fabricForm, weight: e.target.value })}
                              placeholder="e.g. 290 GSM (All Season)"
                              className="w-full bg-black border border-white/20 text-white p-2.5 text-xs outline-none focus:border-accent"
                            />
                          </div>
                        </div>

                        {/* Weave Pattern */}
                        <div className="space-y-1">
                          <label className="text-xs uppercase tracking-widest text-white/60 block">Pattern / Weave</label>
                          <input
                            type="text"
                            value={fabricForm.pattern}
                            onChange={(e) => setFabricForm({ ...fabricForm, pattern: e.target.value })}
                            placeholder="e.g. Midnight Glen Check, Fine Chalk Pinstripe, Plain Twill"
                            className="w-full bg-black border border-white/20 text-white p-2.5 text-xs outline-none focus:border-accent"
                          />
                        </div>

                        {/* Compatible Silhouettes Multi-Select */}
                        <div className="space-y-2">
                          <label className="text-xs uppercase tracking-widest text-white/70 block font-semibold">
                            Compatible Silhouettes (Where This Fabric Appears)
                          </label>
                          <div className="grid grid-cols-2 gap-2 bg-black/50 p-3 border border-white/10 rounded">
                            {[
                              { id: 'suit', label: 'Two-Piece Suit' },
                              { id: 'tuxedo', label: 'Tuxedo' },
                              { id: 'three-piece', label: 'Three-Piece Suit' },
                              { id: 'double-breasted', label: 'Double-Breasted' },
                              { id: 'sherwani', label: 'Custom Sherwani' },
                              { id: 'indo-western', label: 'Indo-Western' },
                              { id: 'bandhgala', label: 'Bandhgala / Jodhpuri' },
                            ].map((sil) => {
                              const checked = (fabricForm.compatibleSilhouettes || []).includes(sil.id);
                              return (
                                <label
                                  key={sil.id}
                                  className="flex items-center gap-2 text-xs text-white/80 cursor-pointer select-none"
                                >
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => {
                                      const current = fabricForm.compatibleSilhouettes || [];
                                      const updated = checked
                                        ? current.filter(s => s !== sil.id)
                                        : [...current, sil.id];
                                      setFabricForm({ ...fabricForm, compatibleSilhouettes: updated });
                                    }}
                                    className="accent-[#C4AC5E]"
                                  />
                                  <span>{sil.label}</span>
                                </label>
                              );
                            })}
                          </div>
                        </div>

                        {/* Description / Tailoring notes */}
                        <div className="space-y-1">
                          <label className="text-xs uppercase tracking-widest text-white/60 block">Description / Hand-feel</label>
                          <textarea
                            rows={3}
                            value={fabricForm.description}
                            onChange={(e) => setFabricForm({ ...fabricForm, description: e.target.value })}
                            placeholder="Craftsmanship hand-feel, drape, and tailoring recommendations..."
                            className="w-full bg-black border border-white/20 text-white p-2.5 text-xs outline-none focus:border-accent leading-relaxed"
                          />
                        </div>

                      </div>
                    </div>

                    {/* Modal Actions */}
                    <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => {
                          setIsCreatingFabric(false);
                          setEditingFabric(null);
                        }}
                        className="px-5 py-2.5 border border-white/20 text-white/70 hover:text-white hover:border-white/40 text-xs uppercase tracking-widest transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isFabricSaving || fabricUploadProgress}
                        className="px-8 py-2.5 bg-accent text-black text-xs uppercase tracking-widest font-bold hover:bg-white transition-colors cursor-pointer disabled:opacity-50"
                      >
                        {isFabricSaving ? 'Saving Swatch...' : isCreatingFabric ? 'Add Fabric Swatch' : 'Save Swatch Changes'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

          </div>
        )}


        {/* Google SEO & Links Tab */}
        {activeTab === 'seo' && <SeoManagerTab />}

    </div>
  );
}
