// pages/student/StudentsPage.js
import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { studentAPI, classAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import Modal from '../../components/common/Modal';
import StudentForm from '../../components/student/StudentForm';
import {
  Search, Plus, Edit2, Trash2, Eye, ChevronLeft, ChevronRight,
  Filter, X, Users,
} from 'lucide-react';
import toast from 'react-hot-toast';

const STATUSES = ['', 'active', 'inactive', 'graduated', 'suspended'];
const GENDERS  = ['', 'male', 'female', 'other'];

const StudentsPage = () => {
  const { isAdmin } = useAuth();

  // ── Data state ─────────────────────────────────────────────
  const [students, setStudents]     = useState([]);
  const [classes, setClasses]       = useState([]);
  const [loading, setLoading]       = useState(true);
  const [total, setTotal]           = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  // ── Filter state ───────────────────────────────────────────
  const [search,  setSearch]  = useState('');
  const [status,  setStatus]  = useState('');
  const [gender,  setGender]  = useState('');
  const [classId, setClassId] = useState('');
  const [page,    setPage]    = useState(1);
  const limit = 10;

  // ── Modal / dialog state ───────────────────────────────────
  const [editStudent,   setEditStudent]   = useState(null);
  const [deleteTarget,  setDeleteTarget]  = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [formLoading,   setFormLoading]   = useState(false);
  const [showFilters,   setShowFilters]   = useState(false);

  // ── Fetch classes once ──────────────────────────────────────
  useEffect(() => {
    classAPI.getAll().then(({ data }) => setClasses(data.classes)).catch(() => {});
  }, []);

  // ── Fetch students (re-runs when filters change) ─────────────
  const fetchStudents = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await studentAPI.getAll({
        search, status, gender, classId, page, limit,
      });
      setStudents(data.students);
      setTotal(data.total);
      setTotalPages(data.totalPages);
    } catch {
      toast.error('Failed to fetch students');
    } finally {
      setLoading(false);
    }
  }, [search, status, gender, classId, page]);

  useEffect(() => { fetchStudents(); }, [fetchStudents]);

  // ── Debounce search ─────────────────────────────────────────
  const [searchInput, setSearchInput] = useState('');
  useEffect(() => {
    const t = setTimeout(() => { setSearch(searchInput); setPage(1); }, 400);
    return () => clearTimeout(t);
  }, [searchInput]);

  // ── Handlers ────────────────────────────────────────────────
  const handleFilterChange = (setter) => (e) => { setter(e.target.value); setPage(1); };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await studentAPI.delete(deleteTarget._id);
      toast.success('Student deleted');
      setDeleteTarget(null);
      fetchStudents();
    } catch {
      toast.error('Delete failed');
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleEditSubmit = async (formData) => {
    setFormLoading(true);
    try {
      await studentAPI.update(editStudent._id, formData);
      toast.success('Student updated!');
      setEditStudent(null);
      fetchStudents();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setFormLoading(false);
    }
  };

  const clearFilters = () => {
    setSearchInput(''); setStatus(''); setGender(''); setClassId(''); setPage(1);
  };
  const hasFilters = searchInput || status || gender || classId;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Students</h1>
          <p className="text-slate-500 text-sm mt-0.5">{total} students found</p>
        </div>
        {isAdmin && (
          <Link to="/students/new" className="btn-primary shrink-0">
            <Plus size={16} /> Add Student
          </Link>
        )}
      </div>

      {/* Search + Filter bar */}
      <div className="card p-4 space-y-3">
        <div className="flex gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text" placeholder="Search by name, email, roll number..."
              value={searchInput} onChange={(e) => setSearchInput(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`btn-secondary shrink-0 ${showFilters ? 'bg-primary-50 border-primary-200 text-primary-700' : ''}`}
          >
            <Filter size={16} /> Filters {hasFilters && <span className="bg-primary-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">!</span>}
          </button>
          {hasFilters && (
            <button onClick={clearFilters} className="btn-secondary shrink-0 text-slate-500">
              <X size={16} /> Clear
            </button>
          )}
        </div>

        {/* Expanded filter row */}
        {showFilters && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100 animate-slide-up">
            <select value={status} onChange={handleFilterChange(setStatus)} className="input-field">
              <option value="">All Statuses</option>
              {STATUSES.filter(Boolean).map((s) => (
                <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
              ))}
            </select>
            <select value={gender} onChange={handleFilterChange(setGender)} className="input-field">
              <option value="">All Genders</option>
              {GENDERS.filter(Boolean).map((g) => (
                <option key={g} value={g}>{g.charAt(0).toUpperCase() + g.slice(1)}</option>
              ))}
            </select>
            <select value={classId} onChange={handleFilterChange(setClassId)} className="input-field">
              <option value="">All Classes</option>
              {classes.map((c) => (
                <option key={c._id} value={c._id}>{c.name}{c.section ? ` (${c.section})` : ''}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <LoadingSpinner size="lg" text="Loading students..." />
          </div>
        ) : students.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-slate-400">
            <Users size={40} className="mb-3 opacity-40" />
            <p className="font-medium">No students found</p>
            <p className="text-sm mt-1">
              {hasFilters ? 'Try adjusting your filters' : 'Add your first student to get started'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  {['Student', 'Roll No.', 'Class', 'Gender', 'Status', 'Actions'].map((h) => (
                    <th key={h} className="text-left px-5 py-3.5 font-semibold text-slate-600 text-xs uppercase tracking-wide whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {students.map((s) => (
                  <tr key={s._id} className="hover:bg-slate-50/60 transition-colors group">
                    {/* Student info */}
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="bg-primary-100 rounded-full h-8 w-8 flex items-center justify-center shrink-0 text-primary-700 font-bold text-xs">
                          {s.firstName?.[0]}{s.lastName?.[0]}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800">{s.firstName} {s.lastName}</p>
                          <p className="text-xs text-slate-400">{s.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-slate-600 font-mono text-xs">{s.rollNumber}</td>
                    <td className="px-5 py-3.5 text-slate-600">{s.class?.name || <span className="text-slate-300">—</span>}</td>
                    <td className="px-5 py-3.5"><Badge label={s.gender} type={s.gender} /></td>
                    <td className="px-5 py-3.5"><Badge label={s.status} type={s.status} /></td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link to={`/students/${s._id}`}
                          className="p-1.5 rounded-lg hover:bg-primary-50 text-slate-400 hover:text-primary-600 transition-colors" title="View">
                          <Eye size={15} />
                        </Link>
                        {isAdmin && (
                          <>
                            <button onClick={() => setEditStudent(s)}
                              className="p-1.5 rounded-lg hover:bg-amber-50 text-slate-400 hover:text-amber-600 transition-colors" title="Edit">
                              <Edit2 size={15} />
                            </button>
                            <button onClick={() => setDeleteTarget(s)}
                              className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors" title="Delete">
                              <Trash2 size={15} />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-4 border-t border-slate-100 bg-slate-50/50">
            <p className="text-sm text-slate-500">
              Page {page} of {totalPages} &nbsp;·&nbsp; {total} total
            </p>
            <div className="flex gap-2">
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-secondary py-1.5 px-3 disabled:opacity-40">
                <ChevronLeft size={16} />
              </button>
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="btn-secondary py-1.5 px-3 disabled:opacity-40">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      <Modal isOpen={!!editStudent} onClose={() => setEditStudent(null)} title="Edit Student" size="lg">
        {editStudent && (
          <StudentForm initialData={editStudent} onSubmit={handleEditSubmit} loading={formLoading} />
        )}
      </Modal>

      {/* Delete confirm */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleteLoading}
        title="Delete Student?"
        message={`This will permanently delete ${deleteTarget?.firstName} ${deleteTarget?.lastName}. This action cannot be undone.`}
      />
    </div>
  );
};

export default StudentsPage;
