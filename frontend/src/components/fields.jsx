import { useId } from 'react';

export const Label = ({ children, ...props }) => (
  <label className="mb-1.5 block text-sm font-medium text-subtle" {...props}>
    {children}
  </label>
);

export const TextField = ({ label, ...props }) => {
  const id = useId();
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <input id={id} className="field" {...props} />
    </div>
  );
};

export const TextAreaField = ({ label, rows = 4, ...props }) => {
  const id = useId();
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <textarea id={id} rows={rows} className="field resize-y" {...props} />
    </div>
  );
};

/** Options are texts, or objects with a value and a label. */
export const SelectField = ({ label, options, ...props }) => {
  const id = useId();
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <select id={id} className="field" {...props}>
        <option value="">Choose one</option>
        {options.map(option => {
          const { value, label: text } = option.value
            ? option
            : { value: option, label: option };
          return (
            <option key={value} value={value}>
              {text}
            </option>
          );
        })}
      </select>
    </div>
  );
};
