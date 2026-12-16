const FormRow = ({
  type,
  name,
  value,
  handleChange,
  labelText,
  onBlur,
  error,
}) => {
  const errorId = error ? `${name}-error` : undefined;
  return (
    <div className="form-row">
      <label htmlFor={name} className="form-label">
        {labelText || name}
      </label>
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={handleChange}
        onBlur={onBlur}
        className="form-input"
        aria-describedby={errorId}
        aria-invalid={error ? "true" : undefined}
      />
      {error && (
        <p id={errorId} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
export default FormRow;
