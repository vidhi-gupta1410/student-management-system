// pages/student/AddStudentPage.js
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { studentAPI } from '../../services/api';
import StudentForm from '../../components/student/StudentForm';
import { ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

const AddStudentPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      await studentAPI.create(formData);
      toast.success('Student added successfully! 🎉');
      navigate('/students');
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to create student.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to="/students" className="btn-secondary py-2 px-3">
          <ArrowLeft size={16} />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Add New Student</h1>
          <p className="text-slate-500 text-sm mt-0.5">Fill in the details below to register a new student.</p>
        </div>
      </div>

      {/* Form card */}
      <div className="card p-6">
        <StudentForm onSubmit={handleSubmit} loading={loading} />
      </div>
    </div>
  );
};

export default AddStudentPage;
