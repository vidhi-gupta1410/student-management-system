// pages/admin/ProfilePage.js
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { authAPI } from '../../services/api';
import { User, Shield, Lock, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import Badge from '../../components/common/Badge';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const [nameForm, setNameForm] = useState({ name: user?.name || '' });
  const [pwForm, setPwForm]     = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [nameLoading, setNameLoading] = useState(false);
  const [pwLoading, setPwLoading]     = useState(false);
  const [pwErrors, setPwErrors]       = useState({});

  const handleNameSave = async (e) => {
    e.preventDefault();
    if (!nameForm.name.trim()) return toast.error('Name cannot be empty');
    setNameLoading(true);
    try {
      const { data } = await authAPI.updateProfile({ name: nameForm.name });
      updateUser(data.user);
      toast.success('Name updated!');
    } catch {
      toast.error('Update failed');
    } finally {
      setNameLoading(false);
    }
  };

  const handlePwSave = async (e) => {
    e.preventDefault();
    const errs = {};
    if (!pwForm.currentPassword) errs.currentPassword = 'Required';
    if (!pwForm.newPassword || pwForm.newPassword.length < 6) errs.newPassword = 'Min 6 characters';
    if (pwForm.newPassword !== pwForm.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    if (Object.keys(errs).length) { setPwErrors(errs); return; }
    setPwLoading(true);
    try {
      await authAPI.updateProfile({ currentPassword: pwForm.currentPassword, newPassword: pwForm.newPassword });
      toast.success('Password changed!');
      setPwForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setPwErrors({});
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setPwLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">My Profile</h1>
        <p className="text-slate-500 text-sm mt-0.5">Manage your account settings</p>
      </div>

      {/* Profile overview */}
      <div className="card p-6 flex items-center gap-5">
        <div className="bg-gradient-to-br from-primary-400 to-indigo-600 rounded-full h-16 w-16 flex items-center justify-center shadow-lg shrink-0">
          <span className="text-white font-bold text-2xl">{user?.name?.[0]?.toUpperCase()}</span>
        </div>
        <div>
          <h2 className="font-bold text-slate-800 text-lg">{user?.name}</h2>
          <p className="text-slate-400 text-sm">{user?.email}</p>
          <div className="mt-2 flex items-center gap-2">
            {user?.role === 'admin' && <Shield size={13} className="text-primary-500" />}
            <Badge label={user?.role} type={user?.role} />
          </div>
        </div>
      </div>

      {/* Update name */}
      <div className="card p-6">
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          <User size={16} className="text-primary-500" /> Update Name
        </h3>
        <form onSubmit={handleNameSave} className="flex gap-3">
          <input
            value={nameForm.name}
            onChange={(e) => setNameForm({ name: e.target.value })}
            className="input-field flex-1"
            placeholder="Your full name"
          />
          <button type="submit" disabled={nameLoading} className="btn-primary shrink-0">
            <Save size={15} /> {nameLoading ? 'Saving...' : 'Save'}
          </button>
        </form>
      </div>

      {/* Change password */}
      <div className="card p-6">
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Lock size={16} className="text-primary-500" /> Change Password
        </h3>
        <form onSubmit={handlePwSave} className="space-y-4" noValidate>
          {[
            { name: 'currentPassword', label: 'Current Password', placeholder: 'Enter current password' },
            { name: 'newPassword', label: 'New Password', placeholder: 'Min. 6 characters' },
            { name: 'confirmPassword', label: 'Confirm New Password', placeholder: 'Re-enter new password' },
          ].map(({ name, label, placeholder }) => (
            <div key={name}>
              <label className="label">{label}</label>
              <input type="password" value={pwForm[name]} placeholder={placeholder}
                onChange={(e) => { setPwForm(p => ({ ...p, [name]: e.target.value })); setPwErrors(p => ({ ...p, [name]: '' })); }}
                className={`input-field ${pwErrors[name] ? 'border-red-400' : ''}`} />
              {pwErrors[name] && <p className="text-red-500 text-xs mt-1">{pwErrors[name]}</p>}
            </div>
          ))}
          <button type="submit" disabled={pwLoading} className="btn-primary">
            <Lock size={15} /> {pwLoading ? 'Changing...' : 'Change Password'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
