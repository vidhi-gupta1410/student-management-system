// components/student/StudentForm.js
import React, { useState, useEffect } from 'react';
import { classAPI } from '../../services/api';

const GENDERS = ['male', 'female', 'other'];
const STATUSES = ['active', 'inactive', 'graduated', 'suspended'];

const StudentForm = ({ initialData = {}, onSubmit, loading }) => {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', rollNumber: '',
    phone: '', dateOfBirth: '', gender: 'male', address: '',
    class: '', status: 'active', guardianName: '', guardianPhone: '',
    ...initialData,
    // Format date for input[type=date]
    dateOfBirth: initialData.dateOfBirth
      ? new Date(initialData.dateOfBirth).toISOString().split('T')[0] : '',
    class: initialData.class?._id || initialData.class || '',
  });
  const [errors, setErrors] = useState({});
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    classAPI.getAll().then(({ data }) => setClasses(data.classes)).catch(() => {});
  }, []);

  const validate = () => {
    const errs = {};
    if (!form.firstName.trim()) errs.firstName = 'First name is required';
    if (!form.lastName.trim()) errs.lastName = 'Last name is required';
    if (!form.email) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email';
    if (!form.rollNumber.trim()) errs.rollNumber = 'Roll number is required';
    if (!form.gender) errs.gender = 'Gender is required';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    // Strip empty class to null
    const payload = { ...form, class: form.class || null };
    onSubmit(payload);
  };

  const Field = ({ name, label, required, children, half }) => (
    <div className={half ? '' : 'col-span-2 sm:col-span-1'}>
      <label className="label">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      {children}
      {errors[name] && <p className="text-red-500 text-xs mt-1">{errors[name]}</p>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="grid grid-cols-2 gap-4">

        <Field name="firstName" label="First Name" required>
          <input name="firstName" value={form.firstName} onChange={handleChange}
            placeholder="John" className={`input-field ${errors.firstName ? 'border-red-400' : ''}`} />
        </Field>

        <Field name="lastName" label="Last Name" required>
          <input name="lastName" value={form.lastName} onChange={handleChange}
            placeholder="Smith" className={`input-field ${errors.lastName ? 'border-red-400' : ''}`} />
        </Field>

        <Field name="email" label="Email Address" required>
          <input name="email" type="email" value={form.email} onChange={handleChange}
            placeholder="john@school.com" className={`input-field ${errors.email ? 'border-red-400' : ''}`} />
        </Field>

        <Field name="rollNumber" label="Roll Number" required>
          <input name="rollNumber" value={form.rollNumber} onChange={handleChange}
            placeholder="STU-001" className={`input-field ${errors.rollNumber ? 'border-red-400' : ''}`} />
        </Field>

        <Field name="phone" label="Phone Number">
          <input name="phone" value={form.phone} onChange={handleChange}
            placeholder="+91 98765 43210" className="input-field" />
        </Field>

        <Field name="dateOfBirth" label="Date of Birth">
          <input name="dateOfBirth" type="date" value={form.dateOfBirth} onChange={handleChange}
            className="input-field" />
        </Field>

        <Field name="gender" label="Gender" required>
          <select name="gender" value={form.gender} onChange={handleChange}
            className={`input-field ${errors.gender ? 'border-red-400' : ''}`}>
            {GENDERS.map((g) => (
              <option key={g} value={g}>{g.charAt(0).toUpperCase() + g.slice(1)}</option>
            ))}
          </select>
        </Field>

        <Field name="status" label="Status">
          <select name="status" value={form.status} onChange={handleChange} className="input-field">
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
            ))}
          </select>
        </Field>

        <div className="col-span-2">
          <label className="label">Class</label>
          <select name="class" value={form.class} onChange={handleChange} className="input-field">
            <option value="">— No class assigned —</option>
            {classes.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}{c.section ? ` (${c.section})` : ''}
              </option>
            ))}
          </select>
        </div>

        <div className="col-span-2">
          <label className="label">Address</label>
          <textarea name="address" value={form.address} onChange={handleChange} rows={2}
            placeholder="123 Main Street, City, State" className="input-field resize-none" />
        </div>

        <Field name="guardianName" label="Guardian Name">
          <input name="guardianName" value={form.guardianName} onChange={handleChange}
            placeholder="Parent / Guardian" className="input-field" />
        </Field>

        <Field name="guardianPhone" label="Guardian Phone">
          <input name="guardianPhone" value={form.guardianPhone} onChange={handleChange}
            placeholder="+91 98765 43210" className="input-field" />
        </Field>
      </div>

      <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-100">
        <button type="submit" disabled={loading} className="btn-primary px-8">
          {loading ? 'Saving...' : 'Save Student'}
        </button>
      </div>
    </form>
  );
};

export default StudentForm;
