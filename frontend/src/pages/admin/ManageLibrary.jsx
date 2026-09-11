import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X, Upload, BookOpen, FileText, Monitor, Eye, Download } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { libraryApi } from '../../services/api';

const TYPE_OPTIONS = [
  { value: 'pdf',          label: 'PDF' },
  { value: 'presentation', label: 'Presentation (PPT/PPTX)' },
  { value: 'report',       label: 'Report' },
  { value: 'other',        label: 'Other Document' },
];

const CAT_OPTIONS = [
  { value: 'university',  label: 'University' },
  { value: 'project',     label: 'Project' },
  { value: 'research',    label: 'Research' },
  { value: 'seminar',     label: 'Seminar' },
  { value: 'competition', label: 'Competition' },
  { value: 'other',       label: 'Other' },
];

const TYPE_COLOR = {
  pdf: '#fb923c', presentation: '#818cf8', report: '#22d3ee', other: '#94a3b8',
};
const TYPE_ICON = { pdf: FileText, presentation: Monitor, report: BookOpen, other: FileText };

const EMPTY = {
  title: '', description: '', type: 'pdf', category: 'university',
  date: '', tags: '', order: 0, downloadable: true,
  fileUrl: '', filePublicId: '', thumbnailUrl: '', thumbnailPublicId: '',
};

export default function ManageLibrary() {
  const [items, setItems]           = useState([]);
  const [showModal, setShowModal]   = useState(false);
  const [editing, setEditing]       = useState(null);
  const [deleteId, setDeleteId]     = useState(null);
  const [thumbPreview, setThumbPreview] = useState('');
  const [fileLabel, setFileLabel]   = useState('');
  const [uploadingFile, setUploadingFile] = useState(false);
  const [uploadingThumb, setUploadingThumb] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');

  const { register, handleSubmit, reset, setValue, watch, formState: { isSubmitting } } = useForm({ defaultValues: EMPTY });

  const fetchItems = () =>
    libraryApi.getAll()
      .then(r => setItems(r.items || []))
      .catch(console.error);

  useEffect(() => { fetchItems(); }, []);

  const toDateInput = d => d ? new Date(d).toISOString().split('T')[0] : '';

  const openCreate = () => {
    setEditing(null);
    reset(EMPTY);
    setThumbPreview('');
    setFileLabel('');
    setShowModal(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    reset({
      ...item,
      date: toDateInput(item.date),
      tags: (item.tags || []).join(', '),
    });
    setThumbPreview(item.thumbnailUrl || '');
    setFileLabel(item.fileUrl ? 'File already uploaded' : '');
    setShowModal(true);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingFile(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await libraryApi.uploadDocument(fd);
      setValue('fileUrl', res.url);
      setValue('filePublicId', res.publicId);
      setFileLabel(file.name);
      toast.success('File uploaded!');
    } catch { toast.error('Upload failed'); }
    finally { setUploadingFile(false); }
  };

  const handleThumbUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingThumb(true);
    try {
      const fd = new FormData();
      fd.append('thumbnail', file);
      const res = await libraryApi.uploadThumbnail(fd);
      setValue('thumbnailUrl', res.url);
      setValue('thumbnailPublicId', res.publicId);
      setThumbPreview(res.url);
      toast.success('Thumbnail uploaded!');
    } catch { toast.error('Thumbnail upload failed'); }
    finally { setUploadingThumb(false); }
  };

  const onSubmit = async (data) => {
    if (!data.fileUrl && !editing?.fileUrl) {
      toast.error('Please upload a document file first');
      return;
    }
    const payload = {
      ...data,
      tags: data.tags ? data.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
      downloadable: Boolean(data.downloadable),
    };
    try {
      editing
        ? await libraryApi.update(editing._id, payload)
        : await libraryApi.create(payload);
      toast.success(editing ? 'Updated!' : 'Added to library!');
      setShowModal(false);
      fetchItems();
    } catch (e) { toast.error(e.message || 'Error'); }
  };

  const confirmDelete = async () => {
    try {
      await libraryApi.delete(deleteId);
      toast.success('Deleted');
      setDeleteId(null);
      fetchItems();
    } catch { toast.error('Delete failed'); }
  };

  const inputCls = 'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500 transition-all';
  const filtered = activeFilter === 'all' ? items : items.filter(i => i.category === activeFilter || i.type === activeFilter);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-heading font-bold text-white">Manage Library</h1>
          <p className="text-slate-400 mt-1">{items.length} documents total</p>
        </div>
        <button onClick={openCreate} className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Document
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { value: 'all', label: `All (${items.length})` },
          ...TYPE_OPTIONS.map(t => ({ value: t.value, label: `${t.label} (${items.filter(i => i.type === t.value).length})` })),
        ].map(f => (
          <button
            key={f.value}
            onClick={() => setActiveFilter(f.value)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${activeFilter === f.value ? 'bg-primary-500 text-white' : 'glass text-slate-400'}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map(item => {
          const color = TYPE_COLOR[item.type] || '#94a3b8';
          const Icon = TYPE_ICON[item.type] || FileText;
          return (
            <div key={item._id} className="glass rounded-2xl overflow-hidden group relative">
              {/* Thumbnail / icon */}
              <div
                className="h-36 flex items-center justify-center relative overflow-hidden"
                style={{ background: `${color}10`, borderBottom: `1px solid ${color}20` }}
              >
                {item.thumbnailUrl
                  ? <img src={item.thumbnailUrl} alt={item.title} className="w-full h-full object-cover" />
                  : <Icon className="w-12 h-12 opacity-25" style={{ color }} />
                }
                <span className="absolute top-2 left-2 text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{ background: `${color}25`, color, border: `1px solid ${color}40` }}>
                  {item.type}
                </span>
              </div>
              {/* Info */}
              <div className="p-3">
                <p className="text-white text-xs font-medium truncate font-heading">{item.title}</p>
                <p className="text-slate-500 text-xs capitalize mt-0.5">{item.category}</p>
              </div>
              {/* Hover actions */}
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-3">
                <div className="flex gap-2">
                  <a href={item.fileUrl} target="_blank" rel="noreferrer"
                    className="p-2 bg-white/10 hover:bg-primary-500/50 rounded-lg transition-all" title="Preview">
                    <Eye className="w-3.5 h-3.5 text-white" />
                  </a>
                  {item.downloadable && (
                    <a href={item.fileUrl} download target="_blank" rel="noreferrer"
                      className="p-2 bg-white/10 hover:bg-accent-500/50 rounded-lg transition-all" title="Download">
                      <Download className="w-3.5 h-3.5 text-white" />
                    </a>
                  )}
                  <button onClick={() => openEdit(item)}
                    className="p-2 bg-white/10 hover:bg-primary-500/50 rounded-lg transition-all">
                    <Pencil className="w-3.5 h-3.5 text-white" />
                  </button>
                  <button onClick={() => setDeleteId(item._id)}
                    className="p-2 bg-white/10 hover:bg-red-500/50 rounded-lg transition-all">
                    <Trash2 className="w-3.5 h-3.5 text-white" />
                  </button>
                </div>
                <p className="text-white text-xs text-center leading-tight line-clamp-2">{item.title}</p>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="col-span-4 text-center py-16 text-slate-500">
            <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No documents yet. Add your first one!</p>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={e => e.target === e.currentTarget && setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-xl glass p-6 max-h-[92vh] overflow-y-auto rounded-2xl"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-heading font-bold text-white">{editing ? 'Edit' : 'Add'} Library Item</h2>
                <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

                {/* File Upload */}
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Document File * (PDF, PPT, PPTX, DOC, DOCX)</label>
                  <label className="flex items-center gap-3 px-4 py-3 glass glass-hover rounded-xl text-slate-400 hover:text-white text-sm cursor-pointer">
                    {uploadingFile
                      ? <div className="w-4 h-4 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
                      : <Upload className="w-4 h-4" />
                    }
                    <span className="truncate">{uploadingFile ? 'Uploading...' : fileLabel || (editing?.fileUrl ? 'Replace file' : 'Upload file')}</span>
                    <input type="file" accept=".pdf,.ppt,.pptx,.doc,.docx" onChange={handleFileUpload} className="hidden" />
                  </label>
                  {editing?.fileUrl && !fileLabel.includes('uploaded') && (
                    <p className="text-slate-500 text-xs mt-1.5 flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      <a href={editing.fileUrl} target="_blank" rel="noreferrer" className="underline hover:text-white">View current file</a>
                    </p>
                  )}
                </div>

                {/* Thumbnail */}
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Cover Image (optional)</label>
                  <div className="flex items-start gap-3">
                    {thumbPreview && (
                      <img src={thumbPreview} alt="thumb" className="w-16 h-16 object-cover rounded-xl" />
                    )}
                    <label className="flex items-center gap-2 px-4 py-3 glass glass-hover rounded-xl text-slate-400 hover:text-white text-sm cursor-pointer flex-1 justify-center">
                      {uploadingThumb
                        ? <div className="w-4 h-4 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
                        : <Upload className="w-4 h-4" />
                      }
                      {uploadingThumb ? 'Uploading...' : thumbPreview ? 'Change Cover' : 'Upload Cover Image'}
                      <input type="file" accept="image/*" onChange={handleThumbUpload} className="hidden" />
                    </label>
                  </div>
                </div>

                {/* Title */}
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Title *</label>
                  <input {...register('title', { required: true })} className={inputCls} placeholder="e.g. Final Year Project Presentation" />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Description</label>
                  <textarea {...register('description')} rows={2} className={`${inputCls} resize-none`} placeholder="Brief description..." />
                </div>

                {/* Type + Category */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Type</label>
                    <select {...register('type')} className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500 transition-all">
                      {TYPE_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Category</label>
                    <select {...register('category')} className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500 transition-all">
                      {CAT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                  </div>
                </div>

                {/* Tags + Date */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Tags (comma-separated)</label>
                    <input {...register('tags')} className={inputCls} placeholder="ML, DevOps, FYP" />
                  </div>
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Date</label>
                    <input {...register('date')} type="date" className={inputCls} />
                  </div>
                </div>

                {/* Order + Downloadable */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Order</label>
                    <input {...register('order', { valueAsNumber: true })} type="number" className={inputCls} />
                  </div>
                  <div className="flex items-center gap-3 pt-6">
                    <input {...register('downloadable')} type="checkbox" id="downloadable" className="w-4 h-4 accent-primary-500" />
                    <label htmlFor="downloadable" className="text-sm text-slate-300 cursor-pointer">Allow Download</label>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 btn-outline">Cancel</button>
                  <button type="submit" disabled={isSubmitting || uploadingFile || uploadingThumb} className="flex-1 btn-primary">
                    {isSubmitting ? '...' : editing ? 'Update' : 'Add to Library'}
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
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="glass p-6 max-w-sm w-full rounded-2xl">
              <h3 className="font-heading font-bold text-white mb-2">Delete Document?</h3>
              <p className="text-slate-400 text-sm mb-6">This will permanently remove the document and its file from storage.</p>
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
