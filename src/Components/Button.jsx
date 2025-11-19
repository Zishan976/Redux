import React from "react";

const Button = ({ children, type, handler }) => {
  const style =
    type === "denger"
      ? "px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
      : "px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600";

  return (
    <div>
      <button onClick={handler} className={style}>
        {children}
      </button>
    </div>
  );
};

export default Button;
