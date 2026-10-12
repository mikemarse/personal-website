import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
}

export const Button = ({
  children,
  variant,
  ...props
}: {
  children: string;
  variant: ButtonProps;
}) => {
  return (
    <button className="flex" {...props}>
      {children}
    </button>
  );
};
