function Button({ text, type = "button" }) {
  return (
    <button className="login-btn">
        {text}
    </button>
  );
}

export default Button;