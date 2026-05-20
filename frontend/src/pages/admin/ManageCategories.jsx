import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import GlassCard from '../../components/ui/GlassCard';
import { categoriesApi, subCategoriesApi } from '../../services/api';

const EMPTY_CAT = { name: '', slug: '', icon: '', order: 0 };
const EMPTY_SUB = { name: '', slug: '', category: '', order: 0 };

export default function ManageCategories() {
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('category');
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm();

  const fetchAll = async () => {
    const [c, s] = await Promise.all([
      categoriesApi.getAll(),
      subCategoriesApi.getAll(),
    ]);
    setCategories(c.categories || []);
    setSubCategories(s.subCategories || []);
  };

  useEffect(() => { fetchAll(); }, []);

  const openCreate = (type) => {
    setModalType(type);
    setEditing(null);
    reset(type === 'category' ? EMPTY_CAT : EMPTY_SUB);
    setShowModal(true);
  };

  const openEdit = (item, type) => {
    setModalType(type);
    setEditing(item);
    reset(type === 'category' ? item : { ...item, category: item.category?._id || item.category });
    setShowModal(true);
  };

  const onSubmit = async (data) => {
    try {
      if (modalType === 'category') {
        editing ? await categoriesApi.update(editing._id, data) : await categoriesApi.create(data);
      } else {
        editing ? await subCategoriesApi.update(editing._id, data) : await subCategoriesApi.create(data);
      }
      toast.success(editing ? 'Updated!' : 'Created!');
      setShowModal(false);
      fetchAll();
    } catch (e) { toast.error(e.message || 'Error'); }
  };

  const confirmDelete = async () => {
    try {
      if (deleteTarget.type === 'category') await categoriesApi.delete(deleteTarget._id);
      else await subCategoriesApi.delete(deleteTarget._id);
      toast.success('Deleted');
      setDeleteTarget(null);
      fetchAll();
    } catch { toast.error('Delete failed'); }
  };

  const inputCls = 'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500 transition-all';

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-heading font-bold text-white">Manage Categories</h1>
        <p className="text-slate-400 mt-1">Organize your project categories and sub-categories</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Categories */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">Categories</h2>
            <button onClick={() => openCreate('category')} className="btn-primary text-sm py-2 px-3 flex items-center gap-1.5">
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </div>
          <GlassCard className="overflow-hidden divide-y divide-white/5" hover={false}>
            {categories.length === 0 ? (
              <p className="text-slate-500 text-sm p-4">No categories yet</p>
            ) : categories.map(cat => (
              <div key={cat._id} className="flex items-center justify-between px-4 py-3">
                <div>
                  <p className="text-white text-sm font-medium">{cat.name}</p>
                  <p className="text-slate-500 text-xs">{cat.slug}</p>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => openEdit(cat, 'category')} className="p-1.5 text-slate-400 hover:text-primary-400 hover:bg-primary-500/10 rounded-lg transition-all">
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => setDeleteTarget({ ...cat, type: 'category' })} className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </GlassCard>
        </div>

        {/* Sub-Categories */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">Sub-Categories</h2>
            <button onClick={() => openCreate('subcategory')} className="btn-primary text-sm py-2 px-3 flex items-center gap-1.5">
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </div>
          <GlassCard className="overflow-hidden divide-y divide-white/5" hover={false}>
            {subCategories.length === 0 ? (
              <p className="text-slate-500 text-sm p-4">No sub-categories yet</p>
            ) : subCategories.map(sub => (
              <div key={sub._id} className="flex items-center justify-between px-4 py-3">
                <div>
                  <p className="text-white text-sm font-medium">{sub.name}</p>
                  <p className="text-slate-500 text-xs">{sub.category?.name}</p>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => openEdit(sub, 'subcategory')} className="p-1.5 text-slate-400 hover:text-primary-400 hover:bg-primary-500/10 rounded-lg transition-all">
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => setDeleteTarget({ ...sub, type: 'subcategory' })} className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </GlassCard>
        </div>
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
              className="w-full max-w-md glass p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-heading font-bold text-white">
                  {editing ? 'Edit' : 'Add'} {modalType === 'category' ? 'Category' : 'Sub-Category'}
                </h2>
                <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white"><X className="w-5 h-5" /></button>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Name *</label>
                  <input {...register('name', { required: true })} className={inputCls} />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Slug *</label>
                  <input {...register('slug', { required: true })} className={inputCls} placeholder="e.g. ai-ml" />
                </div>
                {modalType === 'category' && (
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Icon</label>
                    <input {...register('icon')} className={inputCls} placeholder="e.g. Code2" />
                  </div>
                )}
                {modalType === 'subcategory' && (
                  <div>
                    <label className="block text-sm text-slate-400 mb-1">Category *</label>
                    <select {...register('category', { required: true })} className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-primary-500 transition-all">
                      <option value="">Select category</option>
                      {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                    </select>
                  </div>
                )}
                <div>
                  <label className="block text-sm text-slate-400 mb-1">Order</label>
                  <input {...register('order', { valueAsNumber: true })} type="number" className={inputCls} />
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
        {deleteTarget && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          >
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="glass p-6 max-w-sm w-full">
              <h3 className="font-heading font-bold text-white mb-2">Delete?</h3>
              <p className="text-slate-400 text-sm mb-6">This cannot be undone.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteTarget(null)} className="flex-1 btn-outline">Cancel</button>
                <button onClick={confirmDelete} className="flex-1 px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl transition-all">Delete</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
