function Input({ type, placeholder, value, onChange, name }) {
  return (
    <input
    //components
      type={type}//props
      placeholder={placeholder}
      value={value}//input box value control
      onChange={onChange}//Every key press-ku call aagum.
      name={name}//input identify
      className="input-field"
    />
  );
}

export default Input;