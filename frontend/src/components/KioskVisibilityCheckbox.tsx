export function KioskVisibilityCheckbox({ defaultChecked = true }: { defaultChecked?: boolean }) {
  return (
    <label className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/40 px-3 py-2.5 text-sm text-slate-300">
      <input name="showInKiosk" type="checkbox" defaultChecked={defaultChecked} className="size-4 accent-blue-500" />
      Show in kiosk mode
    </label>
  );
}
