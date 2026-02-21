import { forwardRef, InputHTMLAttributes } from "react";
import "./input.css";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ error = false, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={`input ${error ? "input-error" : ""}`}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

export default Input;
