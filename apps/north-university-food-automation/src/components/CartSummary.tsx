import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ShoppingBag, X } from 'lucide-react';
import { Button } from '@project/components/ui/button';
import { MEALS, faNum, faShort, faWeekday, rial } from '../lib/format';
import type { MenuOffering } from '../lib/types';

type Props = { cart: MenuOffering[]; total: number; onRemove: (id: string) => void; onCheckout: () => void };

/** Desktop: sticky side panel listing the cart. */
export function CartPanel({ cart, total, onRemove, onCheckout }: Props) {
  return (
    <aside className="sticky top-24 hidden rounded-2xl border bg-card shadow-[var(--shadow-sm)] lg:block">
      <div className="flex items-center gap-2 border-b px-4 py-3">
        <ShoppingBag className="h-4 w-4 text-primary" />
        <h2 className="text-sm font-bold">سبد خرید</h2>
        {cart.length > 0 && <span className="num mr-auto rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">{faNum(cart.length)} قلم</span>}
      </div>
      {cart.length === 0 ? (
        <div className="px-4 py-10 text-center text-xs leading-6 text-muted-foreground">
          <ShoppingBag className="mx-auto mb-2 h-8 w-8 opacity-30" />
          هنوز غذایی انتخاب نکرده‌اید.<br />روی «افزودن» کنار هر غذا بزنید.
        </div>
      ) : (
        <>
          <ul className="max-h-[48vh] divide-y overflow-y-auto">
            <AnimatePresence initial={false}>
              {cart.map((o) => (
                <motion.li key={o.id} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="flex items-center gap-3 px-4 py-2.5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{o.foodName}</p>
                    <p className="text-[11px] text-muted-foreground">{faWeekday(o.serviceDate)} {faShort(o.serviceDate)} · {MEALS[o.mealType]}</p>
                  </div>
                  <span className="num text-xs font-bold">{rial(o.priceRial)}</span>
                  <button onClick={() => onRemove(o.id)} aria-label="حذف از سبد" className="grid h-7 w-7 place-items-center rounded-lg text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"><X className="h-3.5 w-3.5" /></button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
          <div className="space-y-3 border-t bg-muted/40 p-4">
            <div className="flex items-baseline justify-between"><span className="text-xs text-muted-foreground">جمع فاکتور</span><span className="num text-lg font-extrabold">{rial(total)}</span></div>
            <Button onClick={onCheckout} className="h-11 w-full rounded-xl text-sm font-bold">ادامه و پرداخت<ChevronLeft className="mr-1 h-4 w-4" /></Button>
            <p className="text-center text-[10px] leading-5 text-muted-foreground">رزرو قطعی است و قابل لغو یا بازگشت وجه نیست.</p>
          </div>
        </>
      )}
    </aside>
  );
}

/** Mobile: compact bar docked right above the bottom navigation. */
export function CartBar({ cart, total, onCheckout }: Omit<Props, 'onRemove'>) {
  return (
    <AnimatePresence>
      {cart.length > 0 && (
        <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ type: 'spring', stiffness: 420, damping: 36 }}
          className="fixed inset-x-3 z-30 lg:hidden" style={{ bottom: 'calc(4.85rem + env(safe-area-inset-bottom))' }}>
          <button onClick={onCheckout} className="flex w-full items-center gap-3 rounded-2xl border border-primary/20 bg-card/95 p-2 pr-3 text-right shadow-[var(--shadow-lg)] backdrop-blur-xl active:scale-[0.99]">
            <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><ShoppingBag className="h-4 w-4" />
              <span className="num absolute -left-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">{faNum(cart.length)}</span></span>
            <span className="min-w-0 flex-1 leading-tight"><span className="block text-[11px] text-muted-foreground">جمع فاکتور</span><span className="num text-sm font-extrabold">{rial(total)}</span></span>
            <span className="flex items-center rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground">پرداخت<ChevronLeft className="mr-0.5 h-4 w-4" /></span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
