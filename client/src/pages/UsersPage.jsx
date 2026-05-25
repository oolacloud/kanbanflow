import { useEffect, useState } from 'react';
import { useUsuariosStore } from '../store/usuariosStore.js';
import { useUiStore } from '../store/uiStore.js';
import UsuarioModal from '../components/usuarios/UsuarioModal.jsx';
import Avatar from '../components/Avatar.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';

export default function UsersPage() {
  const { usuarios, fetchUsuarios, deleteUsuario } = useUsuariosStore();
  const addToast = useUiStore(s => s.addToast);
  const [modalUser, setModalUser] = useState(undefined);
  const [confirmId, setConfirmId] = useState(null);

  useEffect(() => { fetchUsuarios(); }, []);

  const handleDelete = async () => {
    try {
      await deleteUsuario(confirmId);
      addToast('Usuario eliminado', 'success');
    } catch {
      addToast('Error al eliminar', 'error');
    } finally {
      setConfirmId(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold">Usuarios</h1>
        <button onClick={() => setModalUser(null)} className="bg-indigo-600 text-white px-3 py-1.5 rounded-lg text-sm hover:bg-indigo-700">
          + Nuevo usuario
        </button>
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-700 text-xs uppercase text-gray-500 dark:text-gray-400">
            <tr>
              <th className="px-4 py-3 text-left">Usuario</th>
              <th className="px-4 py-3 text-left">Puesto</th>
              <th className="px-4 py-3 text-left hidden sm:table-cell">Correo</th>
              <th className="px-4 py-3 text-left hidden md:table-cell">Celular</th>
              <th className="px-4 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y dark:divide-gray-700">
            {usuarios.map(u => (
              <tr key={u.id} className="hover:bg-gray-50 dark:hover:bg-gray-750">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Avatar nombre={u.nombre} size="sm" />
                    <span className="font-medium">{u.nombre}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-500">{u.puesto}</td>
                <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">{u.correo}</td>
                <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{u.celular}</td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => setModalUser(u)} className="text-indigo-500 hover:underline text-xs mr-3">Editar</button>
                  <button onClick={() => setConfirmId(u.id)} className="text-red-400 hover:underline text-xs">Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {modalUser !== undefined && <UsuarioModal usuario={modalUser} onClose={() => setModalUser(undefined)} />}
      {confirmId && (
        <ConfirmDialog
          message="¿Eliminar este usuario?"
          onConfirm={handleDelete}
          onCancel={() => setConfirmId(null)}
        />
      )}
    </div>
  );
}
