import React from "react";
import { useState } from "react";

const TestimonialForm = ({handleData}) => {
  const [nama, setNama] = useState("");
  const [review, setReview] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    handleData(nama, review);
  }

  return (
    <form className="testimonial-form" onSubmit={handleSubmit}>
      <label>
        <span>Nama</span>
        <input
          type="text"
          onChange={(e) => setNama(e.target.value)}
          placeholder="Nama (opsional)"
        />
      </label>
      <label>
        <span>Ulasan</span>
        <textarea
          onChange={(e) => setReview(e.target.value)}
          placeholder="Tulis ulasan singkat Anda"
          rows={3}
        ></textarea>
      </label>
      <div className="form-actions">
        <button type="submit" className="btn primary">
          Kirim Testimoni
        </button>
      </div>
    </form>
  );
};

export default TestimonialForm;
