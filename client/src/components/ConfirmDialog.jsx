export default function ConfirmDialog({ message, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl max-w-sm w-full mx-4">
        <p className="text-sm mb-4">{message}</p>
        <div className="flex justify-end gap-2">
          <button onClick={onCancel} className="px-3 py-1.5 rounded-lg border text-sm hover:bg-gray-50 dark:hover:bg-gray-700">Cancelar</button>
          <button onClick={onConfirm} className="px-3 py-1.5 rounded-lg bg-red-500 text-white text-sm hover:bg-red-600">Eliminar</button>
        </div>
      </div>
    </div>
  );
}
