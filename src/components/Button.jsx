/* eslint-disable react/prop-types */
export default function Button({ children, type = 'button', onClick, full }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-sm font-medium text-white shadow-lg shadow-blue-900/40 transition ${
        full ? 'w-full' : ''
      }`}
    >
      {children}
    </button>
  )
}
