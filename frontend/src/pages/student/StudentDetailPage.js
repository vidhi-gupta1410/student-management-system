// pages/student/StudentDetailPage.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { studentAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import Badge from '../../components/common/Badge';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import StudentForm from '../../components/student/StudentForm';
import { ArrowLeft, Edit2, Trash2, Mail, Phone, MapPin, User, BookOpen, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';

const InfoRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-3 py-3 border-b border-slate-50 last:border-0">
    <div className="bg-slate-100 p-2 rounded-lg shrink-0 mt-0.5">
      <Icon size={14} className="text-slate-500" />
    </div>
    <div>
      <p className="text-xs text-slate-400 font-medium">{label}</p>
      <p className="text-sm text-slate-700 font-medium mt-0.5">{value || '—'}</p>
    </div>
  </div>
);

const StudentDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAdmin } = useAuth();

  const [student, setStudent]           = useState(null);
  const [loading, setLoading]           = useState(true);
  const [editOpen, setEditOpen]         = useState(false);
  const [deleteOpen, setDeleteOpen]     = useState(false);
  const [formLoading, setFormLoading]   = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await studentAPI.getOne(id);
        setStudent(data.student);
      } catch {
        toast.error('Student not found');
        navigate('/students');
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id, navigate]);

  const handleEditSubmit = async (formData) => {
    setFormLoading(true);
    try {
      const { data } = await studentAPI.update(id, formData);
      setStudent(data.student);
      setEditOpen(false);
      toast.success('Student updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await studentAPI.delete(id);
      toast.success('Student deleted');
      navigate('/students');
    } catch {
      toast.error('Delete failed');
      setDeleteLoading(false);
    }
  };

  if (loading) return <div className="flex items-center justify-center h-64"><LoadingSpinner size="lg" /></div>;
  if (!student) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link to="/students" className="btn-secondary py-2 px-3"><ArrowLeft size={16} /></Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">{student.firstName} {student.lastName}</h1>
            <p className="text-slate-500 text-sm mt-0.5">Student Profile</p>
          </div>
        </div>
        {isAdmin && (
          <div className="flex gap-2">
            <button onClick={() => setEditOpen(true)} className="btn-secondary">
              <Edit2 size={15} /> Edit
            </button>
            <button onClick={() => setDeleteOpen(true)} className="btn-danger">
              <Trash2 size={15} /> Delete
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile card */}
        <div className="card p-6 flex flex-col items-center text-center">
          <div className="bg-gradient-to-br from-primary-400 to-indigo-600 rounded-full h-20 w-20 flex items-center justify-center mb-4 shadow-lg">
            <span className="text-white font-bold text-2xl font-display">
              {student.firstName?.[0]}{student.lastName?.[0]}
            </span>
          </div>
          <h2 className="font-bold text-slate-800 text-lg">{student.firstName} {student.lastName}</h2>
          <p className="text-slate-400 text-sm font-mono mt-1">{student.rollNumber}</p>
          <div className="flex gap-2 mt-3 flex-wrap justify-center">
            <Badge label={student.status} type={student.status} />
            <Badge label={student.gender} type={student.gender} />
          </div>
          {student.class && (
            <div className="mt-4 w-full bg-primary-50 rounded-xl p-3">
              <p className="text-xs text-primary-500 font-semibold uppercase tracking-wide">Class</p>
              <p className="text-primary-800 font-bold mt-1">
                {student.class.name}{student.class.section ? ` · ${student.class.section}` : ''}
              </p>
            </div>
          )}
          {student.age && (
            <p className="text-slate-400 text-sm mt-3">Age: <span className="font-semibold text-slate-600">{student.age} years</span></p>
          )}
        </div>

        {/* Details */}
        <div className="lg:col-span-2 space-y-4">
          {/* Contact info */}
          <div className="card p-5">
            <h3 className="font-bold text-slate-700 text-sm uppercase tracking-wide mb-2">Contact Information</h3>
            <InfoRow icon={Mail}     label="Email"         value={student.email} />
            <InfoRow icon={Phone}    label="Phone"         value={student.phone} />
            <InfoRow icon={MapPin}   label="Address"       value={student.address} />
            <InfoRow icon={Calendar} label="Date of Birth" value={student.dateOfBirth ? new Date(student.dateOfBirth).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : null} />
          </div>

          {/* Guardian info */}
          <div className="card p-5">
            <h3 className="font-bold text-slate-700 text-sm uppercase tracking-wide mb-2">Guardian Information</h3>
            <InfoRow icon={User}  label="Guardian Name"  value={student.guardianName} />
            <InfoRow icon={Phone} label="Guardian Phone" value={student.guardianPhone} />
          </div>

          {/* Academic */}
          <div className="card p-5">
            <h3 className="font-bold text-slate-700 text-sm uppercase tracking-wide mb-2">Academic</h3>
            <InfoRow icon={BookOpen} label="Assigned Class" value={student.class ? `${student.class.name}${student.class.section ? ` (${student.class.section})` : ''}` : 'Not assigned'} />
            <InfoRow icon={Calendar} label="Enrolled On"    value={new Date(student.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} />
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      <Modal isOpen={editOpen} onClose={() => setEditOpen(false)} title="Edit Student" size="lg">
        <StudentForm initialData={student} onSubmit={handleEditSubmit} loading={formLoading} />
      </Modal>

      {/* Delete confirm */}
      <ConfirmDialog
        isOpen={deleteOpen} onClose={() => setDeleteOpen(false)}
        onConfirm={handleDelete} loading={deleteLoading}
        title="Delete Student?"
        message={`This will permanently delete ${student.firstName} ${student.lastName}.`}
      />
    </div>
  );
};

export default StudentDetailPage;
