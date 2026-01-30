import React, { useEffect, useState } from "react";
import TestimonialForm from "./TestimonialForm";

export default function SocialProof() {
  const [showForm, setShowForm] = useState(false);
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem("dataReview");
    return saved ? JSON.parse(saved) : [];
  });

  function handleData(nama, review) {
    const newEntry = { nama, review };
    setData([...data, newEntry]);
    setShowForm(false);
  }
  console.log(data);

  useEffect(() => {
    localStorage.setItem("dataReview", JSON.stringify(data));
  }, [data]);

  return (
    <section className="social container">
      <h2>Testimoni Pelanggan</h2>

      <div className="social-grid">
        {data.map((entry, index) => (
          <blockquote key={index} className="testi">
            “{entry.review}”<cite>— {entry.nama || "Anonim"}</cite>
          </blockquote>
        ))}
      </div>

      <div className="testi-action">
        <button className="btn primary" onClick={() => setShowForm(true)}>
          Kirim Testimoni
        </button>
      </div>

      {/* MODAL */}
      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowForm(false)}>
              ✕
            </button>
            <TestimonialForm handleData={handleData} />
          </div>
        </div>
      )}
    </section>
  );
}
