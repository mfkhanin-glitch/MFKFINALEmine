"use client";
import { useState, useEffect, useRef } from 'react';

export default function AdminDashboard() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [isSaving, setIsSaving] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'default' | 'name' | 'id' | 'images'>('default');

  // Drag and drop state
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{ done: number; total: number } | null>(null);
  const [customImageUrl, setCustomImageUrl] = useState('');
  
  // Inquiries state
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);
  const [activeTab, setActiveTab] = useState<'inventory' | 'inquiries' | 'blogs' | 'measurements'>('inventory');
  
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
    categoryId: 'wedding/designer-suits',
    desc: '',
    images: [] as string[],
    id: ''
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories = [
    { id: 'wedding/designer-suits', label: 'Wedding > Designer Suits' },
    { id: 'wedding/indo-western', label: 'Wedding > Indo-Western' },
    { id: 'wedding/sherwani', label: 'Wedding > Sherwani' },
    { id: 'wedding/pattu-dhoti', label: 'Wedding > Pattu-Dhoti' },
    { id: 'wedding/jodhpuri-suits', label: 'Wedding > Jodhpuri Suits' },
    { id: 'formals/business-suits', label: 'Formals > Business Suits' },
    { id: 'formals/blazers', label: 'Formals > Blazers' },
    { id: 'formals/shirts', label: 'Formals > Shirts' },
    { id: 'custom-tailoring/international-fabrics', label: 'Custom > International Fabrics' },
  ];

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

  const handleDeleteMeasurement = async (id: string) => {
    if (confirm('Are you sure you want to delete this measurement profile?')) {
      await fetch(`/api/measurements/${id}`, { method: 'DELETE' });
      fetchMeasurements();
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchInquiries();
    fetchBlogs();
    fetchMeasurements();
  }, []);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.images.length === 0) {
      alert("Please upload at least 1 image for the piece.");
      return;
    }

    setIsSaving(true);
    try {
      let res;
      if (editingId) {
        res = await fetch(`/api/products/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
      } else {
        res = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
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
    } catch (err: any) {
      alert(err?.message || "An error occurred while saving.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = (product: any) => {
    const defaultImages = product.images && product.images.length > 0 ? product.images : (product.image ? [product.image] : []);
    setFormData({ ...product, images: defaultImages });
    setEditingId(product.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this piece?')) {
      await fetch(`/api/products/${id}`, { method: 'DELETE' });
      fetchProducts();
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
      const res = await fetch(`/api/products/${product.id}`, {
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
      } else {
        alert("Failed to remove angle.");
      }
    } catch (e) {
      console.error(e);
      alert("Error updating piece.");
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

    const payload = {
       ...blogFormData,
       slug: blogFormData.slug.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
    };

    let res;
    if (editingBlogId) {
      res = await fetch(`/api/blogs/${editingBlogId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } else {
      res = await fetch('/api/blogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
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
      await fetch(`/api/blogs/${id}`, { method: 'DELETE' });
      fetchBlogs();
    }
  };

  // Calculate count per category
  const categoryCounts = categories.reduce((acc, cat) => {
    acc[cat.id] = products.filter(p => p.categoryId === cat.id).length;
    return acc;
  }, {} as Record<string, number>);

  const filteredProducts = products
    .filter(p => {
      const matchesSearch = 
        !searchTerm ||
        (p.id && p.id.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (p.name && p.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (p.desc && p.desc.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesCategory = 
        selectedCategoryFilter === 'all' || 
        p.categoryId === selectedCategoryFilter;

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

                {editingId && (
                  <button 
                    type="button" 
                    onClick={() => { setEditingId(null); setFormData({ name: '', categoryId: 'wedding/designer-suits', desc: '', images: [], id: '' }); }}
                    className="text-xs uppercase tracking-widest text-white/70 hover:text-white px-4 py-2 border border-white/20 hover:border-white/40 self-start sm:self-auto"
                  >
                    Cancel Editing
                  </button>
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
                    {categories.map(c => <option key={`cat-${c.id}`} value={c.id}>{c.label}</option>)}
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

                {/* CATEGORY FILTER BUTTONS & PILLS */}
                <div className="space-y-2">
                  <span className="text-[10px] uppercase tracking-widest text-white/40 block">Filter by Category:</span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedCategoryFilter('all')}
                      className={`px-3 py-1.5 text-xs rounded-sm uppercase tracking-wider font-semibold transition-colors flex items-center gap-1.5 ${
                        selectedCategoryFilter === 'all'
                          ? 'bg-accent text-black font-bold shadow-[0_0_10px_rgba(196,172,94,0.3)]'
                          : 'bg-black/60 text-white/70 border border-white/15 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      <span>All Pieces</span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${selectedCategoryFilter === 'all' ? 'bg-black text-accent' : 'bg-white/10 text-white/60'}`}>
                        {products.length}
                      </span>
                    </button>

                    {categories.map((c) => {
                      const count = categoryCounts[c.id] || 0;
                      const isSelected = selectedCategoryFilter === c.id;
                      return (
                        <button
                          key={`filter-${c.id}`}
                          onClick={() => setSelectedCategoryFilter(c.id)}
                          className={`px-3 py-1.5 text-xs rounded-sm uppercase tracking-wider transition-colors flex items-center gap-1.5 ${
                            isSelected
                              ? 'bg-accent text-black font-bold shadow-[0_0_10px_rgba(196,172,94,0.3)]'
                              : 'bg-black/60 text-white/70 border border-white/15 hover:border-white/40 hover:text-white'
                          }`}
                        >
                          <span>{c.label.replace(' > ', ' ')}</span>
                          <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${isSelected ? 'bg-black text-accent' : 'bg-white/10 text-white/60'}`}>
                            {count}
                          </span>
                        </button>
                      );
                    })}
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
                            onClick={() => handleDelete(product.id)} 
                            className="text-[10px] uppercase tracking-widest text-red-400 hover:text-red-300 px-3 py-2 bg-red-950/30 hover:bg-red-950/60 border border-red-900/30 flex-1 transition text-center"
                          >
                            Delete Piece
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
                 <h2 className="text-2xl font-serif text-[#E8E0D0]">Atelier Bespoke Consultations & Inquiries</h2>
                 <p className="text-xs text-white/50 mt-1">Direct bespoke tailoring leads submitted via the 7-Step Custom Experience</p>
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
                   const isBespoke = inquiry.occasion || inquiry.selectedCollection || inquiry.selectedFabric;
                   const clientName = inquiry.fullName || `${inquiry.firstName || ''} ${inquiry.lastName || ''}`.trim() || 'Valued Client';
                   const clientPhone = inquiry.phone || inquiry.whatsapp || inquiry.mobile || '';

                   return (
                     <div key={`inq-${idx}`} className="bg-[#111] border border-white/10 p-6 space-y-6 hover:border-accent/40 transition-colors relative">
                       
                       {/* Header Bar */}
                       <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-white/10 pb-4 gap-4">
                         <div>
                           <div className="flex items-center gap-3">
                             <h3 className="text-xl text-accent font-serif">{clientName}</h3>
                             {isBespoke && (
                               <span className="bg-accent text-black text-[9px] font-mono uppercase font-bold px-2 py-0.5 tracking-wider">
                                 Bespoke Lead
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
                       {isBespoke && (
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
                   <input required type="text" value={blogFormData.slug} onChange={e => setBlogFormData({...blogFormData, slug: e.target.value})} placeholder="e.g. art-of-bespoke" className="w-full bg-black border border-white/20 text-white p-3 outline-none focus:border-accent lowercase" />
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

    </div>
  );
}
