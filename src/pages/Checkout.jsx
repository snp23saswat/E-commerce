import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useCartStore } from '../store/cartStore'

import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

const schema = yup.object({
  paymentMethod: yup.string().oneOf(['cod', 'card']).required(),
  cardNumber: yup
    .string()
    .trim()
    .when('paymentMethod', {
      is: 'card',
      then: (s) =>
        s
          .required('Card number is required')
          .matches(/^[0-9]{13,19}$/, 'Card number must be 13-19 digits'),
      otherwise: (s) => s.notRequired(),
    }),
  expiry: yup
    .string()
    .trim()
    .when('paymentMethod', {
      is: 'card',
      then: (s) =>
        s
          .required('Expiry is required')
          .matches(/^(0[1-9]|1[0-2])\/([0-9]{2})$/, 'Use MM/YY'),
      otherwise: (s) => s.notRequired(),
    }),
  cvv: yup
    .string()
    .trim()
    .when('paymentMethod', {
      is: 'card',
      then: (s) => s.required('CVV is required').matches(/^[0-9]{3,4}$/, 'CVV must be 3-4 digits'),
      otherwise: (s) => s.notRequired(),
    }),
})

export default function CheckoutPage() {
  const navigate = useNavigate()
  const items = useCartStore((s) => s.cartItems)
  const clearCart = useCartStore((s) => s.clearCart)
  const calculateCartTotal = useCartStore((s) => s.calculateCartTotal)

  const subtotal = useMemo(() => calculateCartTotal(), [calculateCartTotal, items])
  const TAX_RATE = 0.1
  const tax = subtotal * TAX_RATE
  const total = subtotal + tax

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      paymentMethod: 'cod',
      cardNumber: '',
      expiry: '',
      cvv: '',
    },
  })

  const activePayment = watch('paymentMethod')

  if (!items.length) {
    return (
      <div className="card-surface p-6">
        <p className="text-sm text-zinc-300">Your cart is empty. Add items to checkout.</p>
        <button className="btn btn-primary mt-4" onClick={() => navigate('/products')}>
          Browse products
        </button>
      </div>
    )
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <section className="card-surface p-6 lg:col-span-2">
        <h2 className="text-xl font-extrabold text-white">Checkout</h2>
        <p className="mt-1 text-sm text-zinc-400">Choose payment method and place your order.</p>

        <div className="mt-5">
          <p className="text-sm font-semibold text-zinc-300">Payment Method</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <label
              className={
                activePayment === 'cod'
                  ? 'card-surface cursor-pointer border-blue-500/60 bg-blue-500/10 p-4'
                  : 'card-surface cursor-pointer p-4'
              }
            >
              <input
                type="radio"
                value="cod"
                {...register('paymentMethod')}
                className="sr-only"
                onChange={() => {
                  setValue('paymentMethod', 'cod', { shouldValidate: true })
                }}
              />
              <p className="text-sm font-extrabold text-white">Cash on Delivery (COD)</p>
              <p className="mt-1 text-sm text-zinc-400">Pay when your order arrives.</p>
            </label>

            <label
              className={
                activePayment === 'card'
                  ? 'card-surface cursor-pointer border-blue-500/60 bg-blue-500/10 p-4'
                  : 'card-surface cursor-pointer p-4'
              }
            >
              <input
                type="radio"
                value="card"
                {...register('paymentMethod')}
                className="sr-only"
                onChange={() => {
                  setValue('paymentMethod', 'card', { shouldValidate: true })
                }}
              />
              <p className="text-sm font-extrabold text-white">Card Payment</p>
              <p className="mt-1 text-sm text-zinc-400">Secure card payment (validated).</p>
            </label>
          </div>
        </div>

        <form
          className="mt-5 grid gap-4"
          onSubmit={handleSubmit(async (values) => {
            void values
            toast.success('Order placed successfully!')
            clearCart()
            navigate('/', { replace: true })
          })}
        >
          {activePayment === 'card' ? (
            <div className="card-surface p-5">
              <p className="text-sm font-extrabold text-white">Card Details</p>

              <div className="mt-4 grid gap-3">
                <label className="text-sm font-semibold text-zinc-300">
                  Card Number
                  <input className="input mt-2" placeholder="1234567812345678" {...register('cardNumber')} />
                  {errors.cardNumber ? (
                    <p className="mt-1 text-xs font-semibold text-red-200">{errors.cardNumber.message}</p>
                  ) : null}
                </label>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="text-sm font-semibold text-zinc-300">
                    Expiry (MM/YY)
                    <input className="input mt-2" placeholder="08/29" {...register('expiry')} />
                    {errors.expiry ? (
                      <p className="mt-1 text-xs font-semibold text-red-200">{errors.expiry.message}</p>
                    ) : null}
                  </label>

                  <label className="text-sm font-semibold text-zinc-300">
                    CVV
                    <input className="input mt-2" placeholder="123" {...register('cvv')} />
                    {errors.cvv ? (
                      <p className="mt-1 text-xs font-semibold text-red-200">{errors.cvv.message}</p>
                    ) : null}
                  </label>
                </div>
              </div>
            </div>
          ) : null}

          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn" onClick={() => navigate('/cart')}>
              Back to Cart
            </button>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Placing order…' : 'Place Order'}
            </button>
          </div>
        </form>
      </section>

      <aside className="card-surface p-6" aria-label="Final order summary">
        <h3 className="text-lg font-extrabold text-white">Final Summary</h3>
        <div className="mt-4 grid gap-2 text-sm">
          <div className="flex items-center justify-between text-zinc-300">
            <span>Subtotal</span>
            <span className="font-bold text-white">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex items-center justify-between text-zinc-300">
            <span>Estimated Tax (10%)</span>
            <span className="font-bold text-white">${tax.toFixed(2)}</span>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-zinc-800 pt-3 text-zinc-200">
            <span className="font-semibold">Total</span>
            <span className="text-base font-extrabold text-white">${total.toFixed(2)}</span>
          </div>
        </div>
      </aside>
    </div>
  )
}

