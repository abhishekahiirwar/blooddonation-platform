import React from "react";

export default function Loader({
  text = "Loading...",
}) {
  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center py-5"
    >
      {/* Spinner */}
      <div
        className="spinner-border text-danger"
        role="status"
        style={{
          width: "3rem",
          height: "3rem",
        }}
      >
        <span className="visually-hidden">
          Loading...
        </span>
      </div>

      {/* Loading Text */}
      <p
        className="mt-3 text-muted fw-semibold"
        style={{
          fontSize: "1rem",
        }}
      >
        {text}
      </p>
    </div>
  );
}