import { useState, useEffect } from 'react';

export function useToast() {
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  return { toast, showToast };
}

export function useConfirmDialog() {
  const [dialog, setDialog] = useState({ show: false, data: null });

  const showDialog = (data) => {
    setDialog({ show: true, data });
  };

  const hideDialog = () => {
    setDialog({ show: false, data: null });
  };

  return { dialog, showDialog, hideDialog };
}
