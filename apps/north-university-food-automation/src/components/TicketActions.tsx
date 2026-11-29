import { RefreshCw } from 'lucide-react';
import ConfirmButton from './ConfirmButton';
import { studentReissueQr } from '../lib/api';
import { faTime } from '../lib/format';

type R = { id: string };

/** Re-issue QR for an active ticket. Reservations are final: no cancellation or refund. */
export default function TicketActions({ r, win, onDone }: { r: R; win: { start: string; end: string }; onDone: () => void }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 px-1">
      <ConfirmButton size="sm" variant="ghost" className="h-8" title="صدور کیو‌آر جدید" confirmLabel="صدور کیو‌آر جدید"
        description="کیو‌آر قبلی (مثلاً اگر عکسش را برای کسی فرستاده‌اید) باطل می‌شود و فقط کیو‌آر جدید برای تحویل معتبر است."
        action={async () => { await studentReissueQr({ id: r.id }); onDone(); return 'کیو‌آر جدید صادر شد.'; }}>
        <RefreshCw className="ms-1 h-3.5 w-3.5" />کیو‌آر جدید
      </ConfirmButton>
      <span className="text-[11px] text-muted-foreground">تحویل: ساعت {faTime(win.start)} تا {faTime(win.end)} روز وعده · رزرو قطعی است و لغو و بازگشت وجه ندارد</span>
    </div>
  );
}
