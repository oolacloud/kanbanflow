import { useState, useEffect } from 'react';
import { useHistoriasStore } from '../../store/historiasStore.js';
import { useUiStore } from '../../store/uiStore.js';
import { useAuthStore } from '../../store/authStore.js';
import ConfirmDialog from '../ConfirmDialog.jsx';
import api from '../../services/api.js';

const COLUMNS = [
  'Product Backlog','Ready to Start','Backlog Refinement','Current Sprint',
  'Working On','Ready for Review','Review','Ready for Delivery','Done','Ready to Delivery'
];

export default function HistoriaModal({ usuarios }) {
  const { activeHistoria, closeModal, addToast } = useUiStore();
  const { createHistoria, updateHistoria, deleteHistoria } = useHistoriasStore();
  const user = useAuthStore(s => s.user);
  const isEdit = !!activeHistoria;

  const [form, setForm] = useState({
    titulo: '', descripcion: '', fecha: '', status: 'Product Backlog',
    prioridad: 'Media', asignadoA: '', comentarios: [],
  });
  const [bitacora, setBitacora] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [etiquetaInput, setEtiquetaInput] = useState('');

  useEffect(() => {
    if (activeHistoria) {
      setForm({
        ...activeHistoria,
        asignadoA: activeHistoria.asignadoA ?? '',
        etiquetas: activeHistoria.etiquetas ?? [],
        comentarios: activeHistoria.comentarios ?? [],
      });
      setEtiquetaInput((activeHistoria.etiquetas ?? []).join(', '));
      api.get('/api/bitacora')
        .then(r => setBitacora(r.data.filter(e => e.historiaId === activeHistoria.id)))
        .catch(() => {});
    }
  }, [activeHistoria]);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        asignadoA: form.asignadoA ? parseInt(form.asignadoA, 10) : null,
        etiquetas: etiquetaInput.split(',').map(t => t.trim()).filter(Boolean),
      };
      if (isEdit) {
        await updateHistoria(activeHistoria.id, payload);
        addToast('Historia actualizada', 'success');
      } else {
        await createHistoria(payload);
        addToast('Historia creada', 'success');
      }
      closeModal();
    } catch {
      addToast('Error al guardar', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    const comment = { id: Date.now(), usuarioId: user.id, texto: newComment.trim(), fecha: new Date().toISOString() };
    const updated = [...(form.comentarios ?? []), comment];
    setForm(f => ({ ...f, comentarios: updated }));
    setNewComment('');
    if (isEdit) await updateHistoria(activeHistoria.id, { comentarios: updated });
  };

  const handleDelete = async () => {
    try {
      await deleteHistoria(activeHistoria.id);
      addToast('Historia eliminada', 'success');
      closeModal();
    } catch {
      addToast('Error al eliminar', 'error');
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 flex items-start justify-center z-40 overflow-y-auto py-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl mx-4">
          <div className="flex items-center justify-between p-5 border-b dark:border-gray-700">
            <h2 className="text-lg font-semibold">{isEdit ? 'Editar historia' : 'Nueva historia'}</h2>
            <button onClick={closeModal} className="text-gray-400 hover:text-gray-600 text-xl">×</button>
          </div>
          <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">Título *</label>
                <input name="titulo" value={form.titulo} onChange={handleChange} required
                  className="w-full border rounded-lg px-3 py-2 text-sm dark:bg-gray-700 dark:border-gray-600" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">Descripción *</label>
                <textarea name="descripcion" value={form.descripcion} onChange={handleChange} required rows={3}
                  className="w-full border rounded-lg px-3 py-2 text-sm resize-none dark:bg-gray-700 dark:border-gray-600" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Fecha *</label>
                <input type="date" name="fecha" value={form.fecha} onChange={handleChange} required
                  className="w-full border rounded-lg px-3 py-2 text-sm dark:bg-gray-700 dark:border-gray-600" />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Status</label>
                <select name="status" value={form.status} onChange={handleChange}
                  className="w-full border rounded-lg px-3 py-2 text-sm dark:bg-gray-700 dark:border-gray-600">
                  {COLUMNS.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Prioridad</label>
                <select name="prioridad" value={form.prioridad} onChange={handleChange}
                  className="w-full border rounded-lg px-3 py-2 text-sm dark:bg-gray-700 dark:border-gray-600">
                  <option>Alta</option><option>Media</option><option>Baja</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Asignado a</label>
                <select name="asignadoA" value={form.asignadoA} onChange={handleChange}
                  className="w-full border rounded-lg px-3 py-2 text-sm dark:bg-gray-700 dark:border-gray-600">
                  <option value="">Sin asignar</option>
                  {usuarios.map(u => <option key={u.id} value={u.id}>{u.nombre} — {u.puesto}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium mb-1">Etiquetas (separadas por coma)</label>
                <input value={etiquetaInput} onChange={e => setEtiquetaInput(e.target.value)}
                  placeholder="auth, frontend, backend"
                  className="w-full border rounded-lg px-3 py-2 text-sm dark:bg-gray-700 dark:border-gray-600" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium mb-2">Comentarios</label>
              <div className="flex flex-col gap-2 mb-2 max-h-32 overflow-y-auto">
                {(form.comentarios ?? []).map(c => {
                  const autor = usuarios.find(u => u.id === c.usuarioId);
                  return (
                    <div key={c.id} className="text-xs bg-gray-50 dark:bg-gray-700 rounded-lg px-3 py-2">
                      <span className="font-medium">{autor?.nombre ?? 'Usuario'}: </span>{c.texto}
                    </div>
                  );
                })}
              </div>
              <div className="flex gap-2">
                <input value={newComment} onChange={e => setNewComment(e.target.value)} placeholder="Agregar comentario..."
                  className="flex-1 border rounded-lg px-3 py-1.5 text-sm dark:bg-gray-700 dark:border-gray-600" />
                <button type="button" onClick={handleAddComment}
                  className="text-sm bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 px-3 rounded-lg">
                  Agregar
                </button>
              </div>
            </div>

            {isEdit && bitacora.length > 0 && (
              <div>
                <label className="block text-xs font-medium mb-2">Historial</label>
                <div className="flex flex-col gap-1 max-h-32 overflow-y-auto">
                  {bitacora.map(e => (
                    <div key={e.id} className="text-xs text-gray-500 dark:text-gray-400">
                      {new Date(e.fecha).toLocaleString('es-MX')} — {e.usuarioNombre}: {e.detalle}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-between items-center pt-2 border-t dark:border-gray-700">
              {isEdit
                ? <button type="button" onClick={() => setShowConfirm(true)} className="text-sm text-red-500 hover:underline">Eliminar</button>
                : <div />
              }
              <div className="flex gap-2">
                <button type="button" onClick={closeModal} className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50 dark:hover:bg-gray-700">Cancelar</button>
                <button type="submit" disabled={saving} className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700 disabled:opacity-50">
                  {saving ? 'Guardando...' : isEdit ? 'Guardar cambios' : 'Crear historia'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
      {showConfirm && (
        <ConfirmDialog
          message={`¿Eliminar "${activeHistoria?.titulo}"? Esta acción no se puede deshacer.`}
          onConfirm={handleDelete}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </>
  );
}
