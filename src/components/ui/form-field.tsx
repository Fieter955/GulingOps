export const FIELD_INPUT_CLASS =
  "w-full px-3.5 py-2.5 rounded-xl text-sm bg-zinc-50/70 border border-zinc-200/80 text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-blue-300 transition-colors";

interface FormFieldProps {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}

export function FormField({ label, required, children }: FormFieldProps) {
  return (
    <label className="block space-y-1.5 text-left">
      <span className="block text-xs font-medium text-zinc-700">
        {label}
        {required && <span className="text-blue-600 ml-0.5">*</span>}
      </span>
      {children}
    </label>
  );
}
