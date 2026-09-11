import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Upload, Star, ImagePlus, FileText } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import GlassCard from '../../components/ui/GlassCard';
import { projectsApi, categoriesApi, subCategoriesApi } from '../../services/api';

const EMPTY = {
  title: '', description: '', longDescription: '', techStack: '',
  githubUrl: '', liveUrl: '', category: '', subCategory: '', featured: false, order: 0,
};

export default function ManageProjects() {
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadingScreenshot, setUploadingScreenshot] = useState(false);
  const [uploadingReadme, setUploadingReadme] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const LIMIT = 10;

  const { register, handleSubmit, reset, watch, setValue, formState: { isSubmitting } } = useForm({ defaultValues: EMPTY });
  const selectedCategory = watch('category');

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const res = await projectsApi.getAll({ page, limit: LIMIT });
      setProjects(res.projects || []);
      setTotal(res.total || 0);
    } catch (e) { toast.error('Failed to load projects'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchProjects(); }, [page]);

  useEffect(() => {
    categoriesApi.getAll().then(r => setCategories(r.categories || [])).catch(console.error);
  }, []);

  useEffect(() => {
    if (!selectedCategory) {
      setSubCategories([]);
      setValue('subCategory', '');
      return;
    }

    subCategoriesApi.getAll({ category: selectedCategory })
      .then(r => setSubCategories(r.subCategories || []))
      .catch(console.error);
  }, [selectedCategory, setValue]);

  const openCreate = () => { setEditing(null); reset(EMPTY); setImagePreview(''); setShowModal(true); };
  const openEdit = (p) => {
    setEditing(p);
    reset({
      ...p,
      techStack: p.techStack?.join(', ') || '',
      category: p.category?._id || p.category || '',
      subCategory: p.subCategory?._id || p.subCategory || '',
    });
    setImagePreview(p.image || '');
    setShowModal(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('image', file);
      const res = await projectsApi.uploadImage(fd);
      setValue('image', res.url);
      setValue('imagePublicId', res.publicId);
      setImagePreview(res.url);
      toast.success('Image uploaded');
    } catch { toast.error('Upload failed'); }
    finally { setUploading(false); }
  };

  const handleScreenshotUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || !editing) return;
    setUploadingScreenshot(true);
    try {
      const fd = new FormData();
      fd.append('image', file);
      const res = await projectsApi.addScreenshot(editing._id, fd);
      setEditing(prev => ({ ...prev, screenshots: res.screenshots || prev.screenshots || [] }));
      toast.success('Screenshot added');
    } catch { toast.error('Screenshot upload failed'); }
    finally { setUploadingScreenshot(false); }
  };

  const handleDeleteScreenshot = async (screenshotId) => {
    if (!editing) return;
    try {
      await projectsApi.deleteScreenshot(editing._id, screenshotId);
      setEditing(prev => ({ ...prev, screenshots: (prev.screenshots || []).filter(s => s._id !== screenshotId) }));
      toast.success('Screenshot removed');
    } catch { toast.error('Failed to remove screenshot'); }
  };

  const handleReadmeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || !editing) return;
    setUploadingReadme(true);
    try {
      const fd = new FormData();
      fd.append('readme', file);
      const res = await projectsApi.uploadReadme(editing._id, fd);
      setEditing(prev => ({ ...prev, readme: res.readme }));
      toast.success('README uploaded');
    } catch { toast.error('README upload failed'); }
    finally { setUploadingReadme(false); e.target.value = ''; }
  };

  const handleDeleteReadme = async () => {
    if (!editing) return;
    try {
      await projectsApi.deleteReadme(editing._id);
      setEditing(prev => ({ ...prev, readme: null }));
      toast.success('README removed');
    } catch { toast.error('Failed to remove README'); }
  };

  const onSubmit = async (data) => {
    const payload = { ...data, techStack: data.techStack.split(',').map(t => t.trim()).filter(Boolean) };

    if (!payload.subCategory) {
      delete payload.subCategory;
    }

    try {
      if (editing) {
        await projectsApi.update(editing._id, payload);
        toast.success('Project updated');
      } else {
        await projectsApi.create(payload);
        toast.success('Project created');
      }
      setShowModal(false);
      fetchProjects();
    } catch (e) { toast.error(e.message || 'Error saving project'); }
  };

  const confirmDelete = async () => {
    try {
      await projectsApi.delete(deleteId);
      toast.success('Project deleted');
      setDeleteId(null);
      fetchProjects();
    } catch { toast.error('Delete failed'); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-heading font-bold text-white">Manage Projects</h1>
          <p className="text-slate-400 mt-1">{total} projects total</p>
        </div>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Project
        </button>
      </div>

      {/* Table */}
      <GlassCard className="overflow-hidden" hover={false}>
        {loading ? (
          <div className="p-8 text-center text-slate-500">Loading...</div>
        ) : projects.length === 0 ? (
          <div className="p-8 text-center text-slate-500">No projects yet. Add your first!</div>
        ) : (
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5 text-left text-slate-400 text-sm">
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Featured</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {projects.map(p => (
                <tr key={p._id} className="hover:bg-white/3 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {p.image ? (
                        <img src={p.image} alt={p.title} className="w-9 h-9 rounded-lg object-cover" />
                      ) : (
                        <div className="w-9 h-9 bg-primary-500/20 rounded-lg flex items-center justify-center">
                          <span className="text-primary-400 text-sm font-bold">{p.title[0]}</span>
                        </div>
                      )}
                      <span className="text-white font-medium text-sm">{p.title}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-400 text-sm">{p.category?.name || '—'}</td>
                  <td className="px-6 py-4">
                    {p.featured && <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`badge text-xs ${p.status === 'active' ? 'text-accent-300 bg-accent-500/20 border-accent-500/30' : ''}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => openEdit(p)} className="p-2 text-slate-400 hover:text-primary-400 hover:bg-primary-500/10 rounded-lg transition-all">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => setDeleteId(p._id)} className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </GlassCard>

      {/* Pagination */}
      {total > LIMIT && (
        <div className="flex justify-center gap-2 mt-6">
          {Array.from({ length: Math.ceil(total / LIMIT) }).map((_, i) => (
            <button
              key={i}
              onClick={() => setPage(i + 1)}
              className={`w-9 h-9 rounded-lg text-sm font-medium transition-all ${page === i + 1 ? 'bg-primary-500 text-white' : 'glass text-slate-400 hover:text-white'}`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}

      {/* Create/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={e => e.target === e.currentTarget && setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-2xl glass p-6 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-heading font-bold text-white text-lg">
                  {editing ? 'Edit Project' : 'Add Project'}
                </h2>
                <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-sm text-slate-400 mb-1">Title *</label>
                    <input {...register('title', { required: true })} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500 transition-all" />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm text-slate-400 mb-1">Description *</label>
                    <textarea {...register('description', { required: true })} rows={3} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500 transition-all resize-none" />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm text-slate-400 mb-1">Long Description</label>
                    <textarea {...register('longDescription')} rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500 transition-all resize-none" placeholder="Detailed description for project detail page..." />
                  </div>

                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Category *</label>
                    <select {...register('category', { required: true })} className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500 transition-all">
                      <option value="">Select category</option>
                      {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Sub-Category</label>
                    <select {...register('subCategory')} className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500 transition-all">
                      <option value="">None</option>
                      {subCategories.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
                    </select>
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm text-slate-400 mb-1">Tech Stack (comma-separated)</label>
                    <input {...register('techStack')} placeholder="React, Node.js, MongoDB" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500 transition-all" />
                  </div>

                  <div>
                    <label className="block text-sm text-slate-400 mb-1">GitHub URL</label>
                    <input {...register('githubUrl')} type="url" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500 transition-all" />
                  </div>

                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Live URL</label>
                    <input {...register('liveUrl')} type="url" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500 transition-all" />
                  </div>

                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Order</label>
                    <input {...register('order', { valueAsNumber: true })} type="number" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500 transition-all" />
                  </div>

                  <div className="flex items-center gap-3 pt-4">
                    <input {...register('featured')} type="checkbox" id="featured" className="w-4 h-4 accent-primary-500" />
                    <label htmlFor="featured" className="text-sm text-slate-300">Featured project</label>
                  </div>

                  {/* Cover Image Upload */}
                  <div className="col-span-2">
                    <label className="block text-sm text-slate-400 mb-2">Cover Image</label>
                    <div className="flex items-center gap-4">
                      {imagePreview && (
                        <img src={imagePreview} alt="Preview" className="w-20 h-20 object-cover rounded-xl" />
                      )}
                      <label className="flex items-center gap-2 px-4 py-2 glass glass-hover rounded-xl text-slate-400 hover:text-white text-sm cursor-pointer">
                        {uploading ? (
                          <div className="w-4 h-4 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <Upload className="w-4 h-4" />
                        )}
                        {uploading ? 'Uploading...' : 'Upload Cover Image'}
                        <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                      </label>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 btn-outline">
                    Cancel
                  </button>
                  <button type="submit" disabled={isSubmitting} className="flex-1 btn-primary">
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto" />
                    ) : editing ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>

              {/* Screenshots Section — only shown when editing */}
              {editing && (
                <div className="mt-8 pt-6 border-t border-white/10">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-heading font-semibold text-white">Screenshots</h3>
                    <label className="flex items-center gap-2 px-3 py-1.5 glass glass-hover rounded-lg text-slate-400 hover:text-white text-xs cursor-pointer">
                      {uploadingScreenshot ? (
                        <div className="w-3 h-3 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <ImagePlus className="w-3.5 h-3.5" />
                      )}
                      {uploadingScreenshot ? 'Uploading...' : 'Add Screenshot'}
                      <input type="file" accept="image/*" onChange={handleScreenshotUpload} className="hidden" disabled={uploadingScreenshot} />
                    </label>
                  </div>

                  {editing.screenshots?.length > 0 ? (
                    <div className="grid grid-cols-3 gap-3">
                      {editing.screenshots.map((shot) => (
                        <div key={shot._id} className="relative group">
                          <img
                            src={shot.url}
                            alt={shot.caption || 'Screenshot'}
                            className="w-full h-24 object-cover rounded-xl"
                          />
                          <button
                            onClick={() => handleDeleteScreenshot(shot._id)}
                            className="absolute top-1 right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="w-3 h-3 text-white" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-slate-600 text-sm text-center py-4">No screenshots yet. Add some to showcase your project.</p>
                  )}
                </div>
              )}

              {/* README.md Section — only shown when editing */}
              {editing && (
                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-heading font-semibold text-white flex items-center gap-2">
                      <FileText className="w-4 h-4 text-primary-400" /> README.md
                    </h3>
                    {!editing.readme?.url && (
                      <label className="flex items-center gap-2 px-3 py-1.5 glass glass-hover rounded-lg text-slate-400 hover:text-white text-xs cursor-pointer">
                        {uploadingReadme ? (
                          <div className="w-3 h-3 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <FileText className="w-3.5 h-3.5" />
                        )}
                        {uploadingReadme ? 'Uploading...' : 'Upload README.md'}
                        <input type="file" accept=".md" onChange={handleReadmeUpload} className="hidden" disabled={uploadingReadme} />
                      </label>
                    )}
                  </div>

                  {editing.readme?.url ? (
                    <div className="flex items-center gap-3 px-4 py-3 rounded-xl" style={{ background: 'rgba(206,254,8,0.05)', border: '1px solid rgba(206,254,8,0.15)' }}>
                      <FileText className="w-5 h-5 text-accent-400 flex-shrink-0" />
                      <span className="text-slate-300 text-sm flex-1 truncate">{editing.readme.filename || 'README.md'}</span>
                      <button
                        onClick={handleDeleteReadme}
                        className="w-6 h-6 bg-red-500/20 hover:bg-red-500 rounded-full flex items-center justify-center transition-colors flex-shrink-0 group"
                        title="Remove README"
                      >
                        <X className="w-3 h-3 text-red-400 group-hover:text-white" />
                      </button>
                    </div>
                  ) : (
                    <p className="text-slate-600 text-sm text-center py-3">No README yet. Upload a .md file to add project documentation.</p>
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
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="glass p-6 max-w-sm w-full"
            >
              <h3 className="font-heading font-bold text-white mb-2">Delete Project?</h3>
              <p className="text-slate-400 text-sm mb-6">This action cannot be undone.</p>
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
