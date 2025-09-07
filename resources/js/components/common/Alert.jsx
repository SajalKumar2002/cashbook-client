import React from "react";

const Alert = ({ type, text }) => {
  return <div className={`alert alert-${type} position-absolute end-0`}>{text}</div>;
};

export default Alert;
