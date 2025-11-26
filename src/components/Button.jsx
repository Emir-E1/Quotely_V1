import styles from "./../Styles/Button.module.css";

function Button({ onClick, disabled, children, className = "" }) {
  return (
    <button
      className={`${styles.btn} ${disabled ? styles.disabled : ""} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;
