import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Upload, Images } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import GlassCard from '../../components/ui/GlassCard';
import { galleryApi } from '../../services/api';

const CATEGORIES = [
  { value: 'university', label: 'University Life' },
  { value: 'winning', label: 'Winning Moments' },
  { value: 'competition', label: 'Competitions' },
  { value: 'extracurricular', label: 'Extra-Curricular' },
  { value: 'memories', label: 'Memories' },
];

const EMPTY = { title: '', description: '', category: 'memories', date: '', order: 0 };

export default function ManageGallery() {
  const [items, setItems] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [uploading, setUploading] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');

  const { register, handleSubmit, reset, setValue, formState: { isSubmitting } } = useForm({ defaultValues: EMPTY });

  const fetchItems = () =>
    galleryApi.getAll()
      .then(r => setItems(r.items || []))
      .catch(console.error);

  useEffect(() => { fetchItems(); }, []);

  const toDateInput = d => d ? new Date(d).toISOString().split('T')[0] : '';

  const openCreate = () => { setEditing(null); reset(EMPTY); setImagePreview(''); setShowModal(true); };
  const openEdit = (item) => {
    setEditing(item);
    reset({ ...item, date: toDateInput(item.date) });
    setImagePreview(item.image || '');
    setShowModal(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('image', file);
      const res = await galleryApi.uploadImage(fd);
      setValue('image', res.url);
      setValue('imagePublicId', res.publicId);
      setImagePreview(res.url);
      toast.success('Image uploaded');
    } catch { toast.error('Upload failed'); }
    finally { setUploading(false); }
  };

  const onSubmit = async (data) => {
    if (!data.image && !editing?.image) {
      toast.error('Please upload an image');
      return;
    }
    try {
      editing ? await galleryApi.update(editing._id, data) : await galleryApi.create(data);
      toast.success(editing ? 'Updated!' : 'Added to gallery!');
      setShowModal(false);
      fetchItems();
    } catch (e) { toast.error(e.message || 'Error'); }
  };

  const confirmDelete = async () => {
    try {
      await galleryApi.delete(deleteId);
      toast.success('Deleted');
      setDeleteId(null);
      fetchItems();
    } catch { toast.error('Delete failed'); }
  };

  const inputCls = 'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500 transition-all';
  const filtered = activeFilter === 'all' ? items : items.filter(i => i.category === activeFilter);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-heading font-bold text-white">Manage Gallery</h1>
          <p className="text-slate-400 mt-1">{items.length} photos total</p>
        </div>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Photo
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setActiveFilter('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${activeFilter === 'all' ? 'bg-primary-500 text-white' : 'glass text-slate-400'}`}
        >
          All ({items.length})
        </button>
        {CATEGORIES.map(cat => (
          <button key={cat.value} onClick={() => setActiveFilter(cat.value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${activeFilter === cat.value ? 'bg-primary-500 text-white' : 'glass text-slate-400'}`}
          >
            {cat.label} ({items.filter(i => i.category === cat.value).length})
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map(item => (
          <div key={item._id} className="relative group rounded-2xl overflow-hidden glass aspect-square">
            <img src={item.image} alt={item.title} className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3">
              <div className="flex justify-end gap-1">
                <button onClick={() => openEdit(item)} className="p-1.5 bg-white/10 hover:bg-primary-500/50 rounded-lg transition-all">
                  <Pencil className="w-3.5 h-3.5 text-white" />
                </button>
                <button onClick={() => setDeleteId(item._id)} className="p-1.5 bg-white/10 hover:bg-red-500/50 rounded-lg transition-all">
                  <Trash2 className="w-3.5 h-3.5 text-white" />
                </button>
              </div>
              <div>
                <p className="text-white text-xs font-medium truncate">{item.title}</p>
                <p className="text-slate-300 text-xs capitalize">{item.category}</p>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-4 text-center py-16 text-slate-500">
            <Images className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No photos yet. Add your first memory!</p>
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={e => e.target === e.currentTarget && setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-lg glass p-6 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-heading font-bold text-white">{editing ? 'Edit' : 'Add'} Gallery Photo</h2>
                <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Image Upload */}
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Photo *</label>
                  <div className="flex items-start gap-4">
                    {imagePreview && (
                      <img src={imagePreview} alt="Preview" className="w-24 h-24 object-cover rounded-xl" />
                    )}
                    <label className="flex items-center gap-2 px-4 py-3 glass glass-hover rounded-xl text-slate-400 hover:text-white text-sm cursor-pointer flex-1 justify-center">
                      {uploading ? <div className="w-4 h-4 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /> : <Upload className="w-4 h-4" />}
                      {uploading ? 'Uploading...' : imagePreview ? 'Change Photo' : 'Upload Photo'}
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Title *</label>
                  <input {...register('title', { required: true })} className={inputCls} placeholder="e.g. First Prize at HackX 2024" />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Description</label>
                  <textarea {...register('description')} rows={3} className={`${inputCls} resize-none`} placeholder="A short description of this memory..." />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Category</label>
                    <select {...register('category')} className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500 transition-all">
                      {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Date</label>
                    <input {...register('date')} type="date" className={inputCls} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Order</label>
                  <input {...register('order', { valueAsNumber: true })} type="number" className={inputCls} />
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 btn-outline">Cancel</button>
                  <button type="submit" disabled={isSubmitting || uploading} className="flex-1 btn-primary">
                    {isSubmitting ? '...' : editing ? 'Update' : 'Add to Gallery'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirm */}
      <AnimatePresence>
        {deleteId && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="glass p-6 max-w-sm w-full">
              <h3 className="font-heading font-bold text-white mb-2">Delete Photo?</h3>
              <p className="text-slate-400 text-sm mb-6">This will permanently remove the photo from your gallery.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteId(null)} className="flex-1 btn-outline">Cancel</button>
                <button onClick={confirmDelete} className="flex-1 px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl transition-all">Delete</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
