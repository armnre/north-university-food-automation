import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { adminStudentCreate } from '../lib/api';
import { Button } from '@project/components/ui/button';
import { Input } from '@project/components/ui/input';
import { Label } from '@project/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@project/components/ui/dialog';
import { errMsg } from '../lib/format';

const FIELDS = [
  ['studentNumber', 'شماره دانشجویی *', 'ltr'], ['nationalId', 'کد ملی *', 'ltr'],
  ['firstName', 'نام *', 'rtl'], ['lastName', 'نام خانوادگی *', 'rtl'],
  ['faculty', 'دانشکده', 'rtl'], ['major', 'رشته', 'rtl'],
  ['degree', 'مقطع', 'rtl'], ['entryYear', 'سال ورود (مثلاً ۱۴۰۳)', 'ltr'],
  ['mobile', 'موبایل', 'ltr'],
] as const;
type Key = (typeof FIELDS)[number][0];
const fa2en = (v: string) => v.replace(/[۰-۹]/g, (d) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));

export default function StudentDialog({ onClose, onSaved }: { onClose: () => void; onSaved: () => void }) {
  const [f, setF] = useState<Record<Key, string>>({ studentNumber: '', nationalId: '', firstName: '', lastName: '', faculty: '', major: '', degree: '', entryYear: '', mobile: '' });
  const [busy, setBusy] = useState(false);
  const nid = fa2en(f.nationalId).replace(/\D/g, '');
  const errors: Partial<Record<Key, string>> = {
    studentNumber: f.studentNumber && !/^\d+$/.test(fa2en(f.studentNumber).trim()) ? 'فقط رقم' : undefined,
    nationalId: f.nationalId && (nid.length < 8 || nid.length > 10) ? 'کد ملی ۱۰ رقم است' : undefined,
    entryYear: f.entryYear && !/^\d{4}$/.test(fa2en(f.entryYear).trim()) ? 'سال ۴ رقمی' : undefined,
  };
  const valid = f.studentNumber.trim() && nid && f.firstName.trim() && f.lastName.trim() && !Object.values(errors).some(Boolean);
  const save = async () => {
    setBusy(true);
    try { await adminStudentCreate({ ...f, nationalId: nid }); toast.success('دانشجو اضافه شد.'); onSaved(); onClose(); }
    catch (e) { toast.error(errMsg(e)); } finally { setBusy(false); }
  };
  return (
    <Dialog open onOpenChange={(o) => !o && !busy && onClose()}>
      <DialogContent dir="rtl" className="max-w-lg">
        <DialogHeader><DialogTitle>افزودن دانشجو</DialogTitle><DialogDescription>دانشجو با شماره دانشجویی و کد ملی خود وارد سامانه می‌شود.</DialogDescription></DialogHeader>
        <div className="grid gap-3 sm:grid-cols-2">
          {FIELDS.map(([k, label, dir]) => (
            <div key={k} className="space-y-1">
              <Label htmlFor={`st-${k}`}>{label}</Label>
              <Input id={`st-${k}`} dir={dir} inputMode={dir === 'ltr' ? 'numeric' : undefined} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
              {errors[k] && <p className="text-xs text-destructive">{errors[k]}</p>}
            </div>
          ))}
        </div>
        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={onClose} disabled={busy}>انصراف</Button>
          <Button onClick={save} disabled={!valid || busy}>{busy && <Loader2 className="ms-1 h-4 w-4 animate-spin" />}ذخیره</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
