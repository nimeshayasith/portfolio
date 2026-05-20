import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Upload, Award } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import GlassCard from '../../components/ui/GlassCard';
import { certificationsApi } from '../../services/api';

const EMPTY = { title: '', issuer: '', date: '', credentialUrl: '', order: 0 };

export default function ManageCertifications() {
  const [certifications, setCertifications] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [uploading, setUploading] = useState(false);

  const { register, handleSubmit, reset, setValue, formState: { isSubmitting } } = useForm({ defaultValues: EMPTY });

  const fetchCerts = () =>
    certificationsApi.getAll()
      .then(r => setCertifications(r.certifications || []))
      .catch(console.error);

  useEffect(() => { fetchCerts(); }, []);

  const toDateInput = d => d ? new Date(d).toISOString().split('T')[0] : '';

  const openCreate = () => { setEditing(null); reset(EMPTY); setImagePreview(''); setShowModal(true); };
  const openEdit = (c) => {
    setEditing(c);
    reset({ ...c, date: toDateInput(c.date) });
    setImagePreview(c.image || '');
    setShowModal(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('image', file);
      const res = await certificationsApi.uploadImage(fd);
      setValue('image', res.url);
      setValue('imagePublicId', res.publicId);
      setImagePreview(res.url);
      toast.success('Image uploaded');
    } catch { toast.error('Upload failed'); }
    finally { setUploading(false); }
  };

  const onSubmit = async (data) => {
    try {
      editing
        ? await certificationsApi.update(editing._id, data)
        : await certificationsApi.create(data);
      toast.success(editing ? 'Updated!' : 'Created!');
      setShowModal(false);
      fetchCerts();
    } catch (e) { toast.error(e.message || 'Error'); }
  };

  const confirmDelete = async () => {
    try {
      await certificationsApi.delete(deleteId);
      toast.success('Deleted');
      setDeleteId(null);
      fetchCerts();
    } catch { toast.error('Delete failed'); }
  };

  const inputCls = 'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500 transition-all';

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-heading font-bold text-white">Manage Certifications</h1>
          <p className="text-slate-400 mt-1">{certifications.length} certifications</p>
        </div>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Certification
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {certifications.map(cert => (
          <GlassCard key={cert._id} className="p-5 flex gap-4" hover={false}>
            <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
              {cert.image ? (
                <img src={cert.image} alt={cert.title} className="w-full h-full object-cover rounded-xl" />
              ) : (
                <Award className="w-6 h-6 text-primary-400" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-white text-sm font-medium truncate">{cert.title}</h3>
              <p className="text-slate-400 text-xs">{cert.issuer}</p>
              <div className="flex gap-2 mt-2">
                <button onClick={() => openEdit(cert)} className="p-1 text-slate-400 hover:text-primary-400 transition-colors">
                  <Pencil className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => setDeleteId(cert._id)} className="p-1 text-slate-400 hover:text-red-400 transition-colors">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </GlassCard>
        ))}
        {certifications.length === 0 && (
          <div className="col-span-3 text-center py-12 text-slate-500">No certifications yet</div>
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
                <h2 className="font-heading font-bold text-white">{editing ? 'Edit' : 'Add'} Certification</h2>
                <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Title *</label>
                  <input {...register('title', { required: true })} className={inputCls} />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Issuer *</label>
                  <input {...register('issuer', { required: true })} className={inputCls} />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Date *</label>
                  <input {...register('date', { required: true })} type="date" className={inputCls} />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Credential URL</label>
                  <input {...register('credentialUrl')} type="url" className={inputCls} />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Order</label>
                  <input {...register('order', { valueAsNumber: true })} type="number" className={inputCls} />
                </div>
                {/* Image Upload */}
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Certificate Image</label>
                  <div className="flex items-center gap-4">
                    {imagePreview && (
                      <img src={imagePreview} alt="Preview" className="w-16 h-16 object-cover rounded-xl" />
                    )}
                    <label className="flex items-center gap-2 px-4 py-2 glass glass-hover rounded-xl text-slate-400 hover:text-white text-sm cursor-pointer">
                      {uploading ? <div className="w-4 h-4 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" /> : <Upload className="w-4 h-4" />}
                      {uploading ? 'Uploading...' : 'Upload Image'}
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 btn-outline">Cancel</button>
                  <button type="submit" disabled={isSubmitting} className="flex-1 btn-primary">
                    {isSubmitting ? '...' : editing ? 'Update' : 'Create'}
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
              <h3 className="font-heading font-bold text-white mb-2">Delete Certification?</h3>
              <p className="text-slate-400 text-sm mb-6">This cannot be undone.</p>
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
