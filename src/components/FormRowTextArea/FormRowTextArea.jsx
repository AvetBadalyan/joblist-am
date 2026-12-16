const FormRowTextArea = ({
  name,
  value,
  handleChange,
  labelText,
  required = false,
  error,
}) => {
  const errorId = error ? `${name}-error` : undefined;
  return (
    <div className="form-row">
      <label htmlFor={name} className="form-label">
        {labelText || name}
      </label>
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={handleChange}
        className="form-textarea"
        required={required}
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

export default FormRowTextArea;
