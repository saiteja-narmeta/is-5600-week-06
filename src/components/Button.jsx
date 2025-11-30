// Button.jsx
const Button = ({ text, handleClick, disabled }) => {
  return (
    <button
      className="pa3 ma2 bg-black white br2"
      onClick={handleClick}
      disabled={disabled}
    >
      {text}
    </button>
  );
};

export default Button;
