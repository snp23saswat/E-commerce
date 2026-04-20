import { Minus, Plus, Trash2 } from 'lucide-react'
import SafeImage from './SafeImage'

export default function CartItem({ item, onRemove, onUpdateQuantity }) {
  const qty = Number(item.quantity) || 1
  const price = Number(item.price) || 0
  const lineTotal = price * qty

  return (
    <div className="card-surface flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
      <SafeImage
        src={item.image}
        alt={item.title}
        className="h-20 w-20 rounded-xl bg-white object-contain p-2"
      />

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold text-white">{item.title}</p>
        <p className="mt-1 text-xs text-zinc-400">${price.toFixed(2)} each</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="btn"
          onClick={() => onUpdateQuantity(item.id, Math.max(1, qty - 1))}
          aria-label="Decrease quantity"
        >
          <Minus className="h-4 w-4" />
        </button>
        <input
          className="input w-20 text-center"
          value={qty}
          onChange={(e) => onUpdateQuantity(item.id, e.target.value)}
          inputMode="numeric"
          aria-label="Quantity"
        />
        <button
          type="button"
          className="btn"
          onClick={() => onUpdateQuantity(item.id, qty + 1)}
          aria-label="Increase quantity"
        >
          <Plus className="h-4 w-4" />
        </button>

        <div className="ml-0 sm:ml-4">
          <p className="text-sm font-extrabold text-white">${lineTotal.toFixed(2)}</p>
        </div>

        <button
          type="button"
          className="btn btn-danger"
          onClick={() => onRemove(item.id)}
          aria-label="Remove item"
        >
          <Trash2 className="h-4 w-4" />
          Remove
        </button>
      </div>
    </div>
  )
}
