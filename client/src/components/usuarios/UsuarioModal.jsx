import { useState, useEffect } from 'react';
import { useUsuariosStore } from '../../store/usuariosStore.js';
import { useUiStore } from '../../store/uiStore.js';

export default function UsuarioModal({ usuario, onClose }) {
  const { createUsuario, updateUsuario } = useUsuariosStore();
  const addToast = useUiStore(s => s.addToast);
  const isEdit = !!usuario;

  const [form, setForm] = useState({ nombre: '', puesto: '', correo: '', celular: '', password: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (usuario) setForm({ ...usuario, password: '' });
  }, [usuario]);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form };
      if (isEdit && !payload.password) delete payload.password;
      if (isEdit) { await updateUsuario(usuario.id, payload); addToast('Usuario actualizado', 'success'); }
      else { await createUsuario(payload); addToast('Usuario creado', 'success'); }
      onClose();
    } catch (err) {
      addToast(err.response?.data?.error ?? 'Error al guardar', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-40">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between p-5 border-b dark:border-gray-700">
          <h2 className="text-lg font-semibold">{isEdit ? 'Editar usuario' : 'Nuevo usuario'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">×</button>
        </div>
        <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-3">
          {[
            { name: 'nombre', label: 'Nombre *', required: true },
            { name: 'puesto', label: 'Puesto' },
            { name: 'correo', label: 'Correo *', type: 'email', required: true },
            { name: 'celular', label: 'Celular' },
          ].map(({ name, label, type = 'text', required }) => (
            <div key={name}>
              <label className="block text-xs font-medium mb-1">{label}</label>
              <input type={type} name={name} value={form[name]} onChange={handleChange} required={required}
                className="w-full border rounded-lg px-3 py-2 text-sm dark:bg-gray-700 dark:border-gray-600" />
            </div>
          ))}
          <div>
            <label className="block text-xs font-medium mb-1">{isEdit ? 'Nueva contraseña (dejar vacío para no cambiar)' : 'Contraseña *'}</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} required={!isEdit}
              className="w-full border rounded-lg px-3 py-2 text-sm dark:bg-gray-700 dark:border-gray-600" />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50 dark:hover:bg-gray-700">Cancelar</button>
            <button type="submit" disabled={saving} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700 disabled:opacity-50">
              {saving ? 'Guardando...' : isEdit ? 'Guardar' : 'Crear'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
