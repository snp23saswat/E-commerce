import { Search } from 'lucide-react'

export default function SearchBar({ value, onChange, placeholder = 'Search products…' }) {
  return (
    <div className="flex w-full items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2">
      <Search className="h-4 w-4 text-zinc-400" />
      <input
        className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search products"
      />
    </div>
  )
}
