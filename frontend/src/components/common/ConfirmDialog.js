// components/common/ConfirmDialog.js
import React from 'react';
import { AlertTriangle } from 'lucide-react';
import Modal from './Modal';

const ConfirmDialog = ({ isOpen, onClose, onConfirm, title, message, loading }) => (
  <Modal isOpen={isOpen} onClose={onClose} title="Confirm Action" size="sm">
    <div className="flex flex-col items-center text-center gap-4">
      <div className="bg-red-50 p-3 rounded-full">
        <AlertTriangle className="text-red-500 h-7 w-7" />
      </div>
      <div>
        <h3 className="font-bold text-slate-800 text-lg">{title}</h3>
        <p className="text-slate-500 text-sm mt-1">{message}</p>
      </div>
      <div className="flex gap-3 w-full">
        <button onClick={onClose} className="btn-secondary flex-1 justify-center" disabled={loading}>
          Cancel
        </button>
        <button onClick={onConfirm} className="btn-danger flex-1 justify-center" disabled={loading}>
          {loading ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </div>
  </Modal>
);

export default ConfirmDialog;
