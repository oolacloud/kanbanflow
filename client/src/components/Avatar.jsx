export default function Avatar({ nombre, size = 'sm' }) {
  const initials = nombre
    ? nombre.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
    : '?';
  const sizes = { sm: 'w-7 h-7 text-xs', md: 'w-9 h-9 text-sm', lg: 'w-11 h-11 text-base' };
  return (
    <div className={`${sizes[size]} rounded-full bg-indigo-500 text-white flex items-center justify-center font-semibold shrink-0`}>
      {initials}
    </div>
  );
}
