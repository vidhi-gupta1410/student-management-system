// pages/admin/ClassesPage.js
import React, { useState, useEffect, useCallback } from 'react';
import { classAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import { Plus, Edit2, Trash2, BookOpen, Users, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';

const emptyForm = { name: '', section: '', description: '', teacherName: '', capacity: 30 };

const ClassesPage = () => {
  const { isAdmin } = useAuth();
  const [classes, setClasses]           = useState([]);
  const [loading, setLoading]           = useState(true);
  const [modalOpen, setModalOpen]       = useState(false);
  const [editClass, setEditClass]       = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm]                 = useState(emptyForm);
  const [formErrors, setFormErrors]     = useState({});
  const [formLoading, setFormLoading]   = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [expandedId, setExpandedId]     = useState(null);
  const [classStudents, setClassStudents] = useState({});

  const fetchClasses = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await classAPI.getAll();
      setClasses(data.classes);
    } catch {
      toast.error('Failed to load classes');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchClasses(); }, [fetchClasses]);

  const openAdd = () => { setForm(emptyForm); setFormErrors({}); setEditClass(null); setModalOpen(true); };
  const openEdit = (cls) => {
    setEditClass(cls);
    setForm({ name: cls.name, section: cls.section || '', description: cls.description || '',
               teacherName: cls.teacherName || '', capacity: cls.capacity || 30 });
    setFormErrors({});
    setModalOpen(true);
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Class name is required';
    if (form.capacity < 1) errs.capacity = 'Capacity must be at least 1';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setFormErrors(errs); return; }
    setFormLoading(true);
    try {
      if (editClass) {
        await classAPI.update(editClass._id, form);
        toast.success('Class updated!');
      } else {
        await classAPI.create(form);
        toast.success('Class created!');
      }
      setModalOpen(false);
      fetchClasses();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await classAPI.delete(deleteTarget._id);
      toast.success('Class deleted');
      setDeleteTarget(null);
      fetchClasses();
    } catch {
      toast.error('Delete failed');
    } finally {
      setDeleteLoading(false);
    }
  };

  const toggleExpand = async (cls) => {
    if (expandedId === cls._id) { setExpandedId(null); return; }
    setExpandedId(cls._id);
    if (!classStudents[cls._id]) {
      try {
        const { data } = await classAPI.getOne(cls._id);
        setClassStudents((p) => ({ ...p, [cls._id]: data.students }));
      } catch {}
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Classes</h1>
          <p className="text-slate-500 text-sm mt-0.5">{classes.length} classes registered</p>
        </div>
        {isAdmin && (
          <button onClick={openAdd} className="btn-primary">
            <Plus size={16} /> Add Class
          </button>
        )}
      </div>

      {/* Class grid */}
      {loading ? (
        <div className="flex items-center justify-center h-48"><LoadingSpinner size="lg" /></div>
      ) : classes.length === 0 ? (
        <div className="card flex flex-col items-center justify-center py-20 text-slate-400">
          <BookOpen size={40} className="mb-3 opacity-40" />
          <p className="font-medium">No classes yet</p>
          {isAdmin && <button onClick={openAdd} className="btn-primary mt-4"><Plus size={16} /> Create first class</button>}
        </div>
      ) : (
        <div className="space-y-3">
          {classes.map((cls) => (
            <div key={cls._id} className="card overflow-hidden">
              {/* Class row */}
              <div className="flex items-center gap-4 p-5">
                {/* Icon */}
                <div className="bg-amber-50 p-3 rounded-xl shrink-0">
                  <BookOpen size={20} className="text-amber-600" />
                </div>
                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-slate-800">{cls.name}</h3>
                    {cls.section && <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">{cls.section}</span>}
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-sm text-slate-400 flex-wrap">
                    {cls.teacherName && <span>👩‍🏫 {cls.teacherName}</span>}
                    <span className="flex items-center gap-1"><Users size={12} /> {cls.studentCount ?? 0} / {cls.capacity} students</span>
                  </div>
                  {cls.description && <p className="text-xs text-slate-400 mt-1 truncate">{cls.description}</p>}
                </div>
                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0">
                  {isAdmin && (
                    <>
                      <button onClick={() => openEdit(cls)} className="btn-secondary py-1.5 px-3 text-xs">
                        <Edit2 size={13} /> Edit
                      </button>
                      <button onClick={() => setDeleteTarget(cls)} className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors">
                        <Trash2 size={15} />
                      </button>
                    </>
                  )}
                  <button onClick={() => toggleExpand(cls)}
                    className={`p-2 rounded-lg hover:bg-slate-100 text-slate-400 transition-all duration-200 ${expandedId === cls._id ? 'rotate-90' : ''}`}>
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>

              {/* Expanded: student list */}
              {expandedId === cls._id && (
                <div className="border-t border-slate-100 bg-slate-50/50 px-5 py-4 animate-slide-up">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Students in this class</p>
                  {!classStudents[cls._id] ? (
                    <LoadingSpinner size="sm" />
                  ) : classStudents[cls._id].length === 0 ? (
                    <p className="text-sm text-slate-400">No students assigned yet.</p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                      {classStudents[cls._id].map((s) => (
                        <div key={s._id} className="flex items-center gap-2 bg-white rounded-xl px-3 py-2 border border-slate-100 text-sm">
                          <div className="bg-primary-100 rounded-full h-6 w-6 flex items-center justify-center text-primary-700 font-bold text-xs shrink-0">
                            {s.firstName?.[0]}{s.lastName?.[0]}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-medium text-slate-700 truncate text-xs">{s.firstName} {s.lastName}</p>
                            <p className="text-slate-400 text-xs font-mono">{s.rollNumber}</p>
                          </div>
                          <Badge label={s.status} type={s.status} />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editClass ? 'Edit Class' : 'Add New Class'} size="md">
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Class Name <span className="text-red-400">*</span></label>
              <input value={form.name} onChange={(e) => setForm(p => ({ ...p, name: e.target.value }))}
                placeholder="e.g. Grade 10" className={`input-field ${formErrors.name ? 'border-red-400' : ''}`} />
              {formErrors.name && <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>}
            </div>
            <div>
              <label className="label">Section</label>
              <input value={form.section} onChange={(e) => setForm(p => ({ ...p, section: e.target.value }))}
                placeholder="e.g. A" className="input-field" />
            </div>
          </div>
          <div>
            <label className="label">Teacher Name</label>
            <input value={form.teacherName} onChange={(e) => setForm(p => ({ ...p, teacherName: e.target.value }))}
              placeholder="Ms. Jane Doe" className="input-field" />
          </div>
          <div>
            <label className="label">Capacity</label>
            <input type="number" value={form.capacity} min={1}
              onChange={(e) => setForm(p => ({ ...p, capacity: parseInt(e.target.value) || 1 }))}
              className={`input-field ${formErrors.capacity ? 'border-red-400' : ''}`} />
          </div>
          <div>
            <label className="label">Description</label>
            <textarea value={form.description} onChange={(e) => setForm(p => ({ ...p, description: e.target.value }))}
              rows={2} placeholder="Optional notes about this class..." className="input-field resize-none" />
          </div>
          <div className="flex justify-end gap-3 pt-2 border-t border-slate-100">
            <button type="button" onClick={() => setModalOpen(false)} className="btn-secondary">Cancel</button>
            <button type="submit" disabled={formLoading} className="btn-primary">
              {formLoading ? 'Saving...' : (editClass ? 'Update Class' : 'Create Class')}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete confirm */}
      <ConfirmDialog
        isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete} loading={deleteLoading}
        title="Delete Class?"
        message={`This will delete "${deleteTarget?.name}" and unassign all students from it.`}
      />
    </div>
  );
};

export default ClassesPage;
