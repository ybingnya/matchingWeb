type FormFieldProps = {
  label: string;
  placeholder: string;
  type?: "text" | "email";
};

export function FormField({ label, placeholder, type = "text" }: FormFieldProps) {
  return (
    <label className="block text-sm text-white/72">
      <span className="mb-2 block">{label}</span>
      <input
        type={type}
        aria-label={label}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-white/28 focus:border-[#ffb26b]"
      />
    </label>
  );
}
