import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, ImagePlus } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import GlassCard from '../../components/ui/GlassCard';
import { experiencesApi } from '../../services/api';

const EMPTY = {
  company: '', role: '', type: 'internship',
  startDate: '', endDate: '', current: false,
  description: '', achievements: '', techStack: '', order: 0,
};

export default function ManageExperiences() {
  const [experiences, setExperiences] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);

  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm({ defaultValues: EMPTY });

  const fetchExperiences = () =>
    experiencesApi.getAll()
      .then(r => setExperiences(r.experiences || []))
      .catch(console.error);

  useEffect(() => { fetchExperiences(); }, []);

  const toDateInput = d => d ? new Date(d).toISOString().split('T')[0] : '';

  const openCreate = () => { setEditing(null); reset(EMPTY); setShowModal(true); };
  const openEdit = (e) => {
    setEditing(e);
    reset({
      ...e,
      startDate: toDateInput(e.startDate),
      endDate: toDateInput(e.endDate),
      achievements: e.achievements?.join('\n') || '',
      techStack: e.techStack?.join(', ') || '',
    });
    setShowModal(true);
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || !editing) return;
    setUploadingPhoto(true);
    try {
      const fd = new FormData();
      fd.append('image', file);
      const res = await experiencesApi.addPhoto(editing._id, fd);
      setEditing(prev => ({ ...prev, photos: res.photos || prev.photos || [] }));
      toast.success('Photo added');
    } catch { toast.error('Photo upload failed'); }
    finally { setUploadingPhoto(false); }
  };

  const handleDeletePhoto = async (photoId) => {
    if (!editing) return;
    try {
      await experiencesApi.deletePhoto(editing._id, photoId);
      setEditing(prev => ({ ...prev, photos: (prev.photos || []).filter(p => p._id !== photoId) }));
      toast.success('Photo removed');
    } catch { toast.error('Failed to remove photo'); }
  };

  const onSubmit = async (data) => {
    const payload = {
      ...data,
      achievements: data.achievements.split('\n').map(a => a.trim()).filter(Boolean),
      techStack: data.techStack.split(',').map(t => t.trim()).filter(Boolean),
    };
    try {
      editing
        ? await experiencesApi.update(editing._id, payload)
        : await experiencesApi.create(payload);
      toast.success(editing ? 'Updated!' : 'Created!');
      setShowModal(false);
      fetchExperiences();
    } catch (e) { toast.error(e.message || 'Error'); }
  };

  const confirmDelete = async () => {
    try {
      await experiencesApi.delete(deleteId);
      toast.success('Deleted');
      setDeleteId(null);
      fetchExperiences();
    } catch { toast.error('Delete failed'); }
  };

  const inputCls = 'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500 transition-all';

  const formatDate = d => d ? new Date(d).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Present';

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-heading font-bold text-white">Manage Experiences</h1>
          <p className="text-slate-400 mt-1">{experiences.length} entries</p>
        </div>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Experience
        </button>
      </div>

      <div className="space-y-4">
        {experiences.map(exp => (
          <GlassCard key={exp._id} className="p-5" hover={false}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="text-white font-semibold">{exp.role}</h3>
                <p className="text-primary-400 text-sm">{exp.company}</p>
                <p className="text-slate-500 text-xs mt-1">
                  {formatDate(exp.startDate)} — {exp.current ? 'Present' : formatDate(exp.endDate)}
                </p>
                {exp.photos?.length > 0 && (
                  <p className="text-slate-600 text-xs mt-2">{exp.photos.length} photo{exp.photos.length !== 1 ? 's' : ''}</p>
                )}
              </div>
              <div className="flex gap-1">
                <button onClick={() => openEdit(exp)} className="p-2 text-slate-400 hover:text-primary-400 hover:bg-primary-500/10 rounded-lg transition-all">
                  <Pencil className="w-4 h-4" />
                </button>
                <button onClick={() => setDeleteId(exp._id)} className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </GlassCard>
        ))}
        {experiences.length === 0 && (
          <div className="text-center py-12 text-slate-500">No experiences yet</div>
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
              className="w-full max-w-2xl glass p-6 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-heading font-bold text-white">{editing ? 'Edit' : 'Add'} Experience</h2>
                <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Company *</label>
                    <input {...register('company', { required: true })} className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Role *</label>
                    <input {...register('role', { required: true })} className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Type</label>
                    <select {...register('type')} className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500 transition-all">
                      <option value="internship">Internship</option>
                      <option value="full-time">Full-time</option>
                      <option value="contract">Contract</option>
                      <option value="freelance">Freelance</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-3 pt-4">
                    <input {...register('current')} type="checkbox" id="current" className="w-4 h-4 accent-primary-500" />
                    <label htmlFor="current" className="text-sm text-slate-300">Currently working here</label>
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Start Date *</label>
                    <input {...register('startDate', { required: true })} type="date" className={inputCls} />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">End Date</label>
                    <input {...register('endDate')} type="date" className={inputCls} />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm text-slate-400 mb-1">Description</label>
                    <textarea {...register('description')} rows={3} className={`${inputCls} resize-none`} />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm text-slate-400 mb-1">Achievements (one per line)</label>
                    <textarea {...register('achievements')} rows={4} className={`${inputCls} resize-none`} placeholder="Built 3 RESTful APIs..." />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm text-slate-400 mb-1">Tech Stack (comma-separated)</label>
                    <input {...register('techStack')} className={inputCls} placeholder="Node.js, Docker, AWS" />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Order</label>
                    <input {...register('order', { valueAsNumber: true })} type="number" className={inputCls} />
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 btn-outline">Cancel</button>
                  <button type="submit" disabled={isSubmitting} className="flex-1 btn-primary">
                    {isSubmitting ? '...' : editing ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>

              {/* Photos Section — only shown when editing */}
              {editing && (
                <div className="mt-8 pt-6 border-t border-white/10">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-heading font-semibold text-white">Experience Photos</h3>
                    <label className="flex items-center gap-2 px-3 py-1.5 glass glass-hover rounded-lg text-slate-400 hover:text-white text-xs cursor-pointer">
                      {uploadingPhoto ? (
                        <div className="w-3 h-3 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <ImagePlus className="w-3.5 h-3.5" />
                      )}
                      {uploadingPhoto ? 'Uploading...' : 'Add Photo'}
                      <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" disabled={uploadingPhoto} />
                    </label>
                  </div>

                  {editing.photos?.length > 0 ? (
                    <div className="grid grid-cols-3 gap-3">
                      {editing.photos.map((photo) => (
                        <div key={photo._id} className="relative group">
                          <img
                            src={photo.url}
                            alt={photo.caption || 'Photo'}
                            className="w-full h-24 object-cover rounded-xl"
                          />
                          <button
                            onClick={() => handleDeletePhoto(photo._id)}
                            className="absolute top-1 right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="w-3 h-3 text-white" />
                          </button>
                          {photo.caption && (
                            <p className="text-xs text-slate-500 mt-1 truncate">{photo.caption}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-slate-600 text-sm text-center py-4">No photos yet. Add photos from competitions or work events.</p>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirm */}
      <AnimatePresence>
        {deleteId && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="glass p-6 max-w-sm w-full">
              <h3 className="font-heading font-bold text-white mb-2">Delete Experience?</h3>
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
