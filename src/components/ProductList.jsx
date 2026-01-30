import React, { useEffect, useState } from "react";
import { createClient } from "contentful";


const client = createClient({
  space: import.meta.env.VITE_CONTENTFUL_SPACE_ID,
  accessToken: import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN,
});

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    client
      .getEntries({ content_type: "parfume" })
      .then((res) => {
        if (!mounted) return;
        res.items.forEach(e => console.log(e.fields));
        const items = res.items.map((i) => ({
          id: i.sys.id,
          name: i.fields.name,
          description: i.fields.description,
          price: i.fields.price,
          category: i.fields.category,
          image: i.fields.image2?.fields?.file?.url
            ? "https:" + i.fields.image2.fields.file.url
            : null,
          featured: i.fields.featured || false,
        }));
        setProducts(items);
      })
      .catch((err) => console.error("Contentful error", err))
      .finally(() => setLoading(false));
    return () => (mounted = false);
  }, []);
  

  // Helper: extract plain text from Contentful Rich Text or return string as-is
  function getPlainText(node) {
    if (!node) return "";
    if (typeof node === "string") return node;
    if (Array.isArray(node)) return node.map(getPlainText).join(" ");
    // Contentful Rich Text Document
    if (node.nodeType && node.content) {
      const extract = (n) => {
        if (!n) return "";
        if (n.nodeType === "text") return n.value || "";
        if (n.content) return n.content.map(extract).join("");
        return "";
      };
      return extract(node);
    }
    // Fallback: stringify
    try {
      return String(node);
    } catch (e) {
      return "";
    }
  }

  if (loading)
    return (
      <section className="container" id="products">
        <p>Memuat produk...</p>
      </section>
    );

  return (
    <section className="container products" id="products">
      <h2>Produk Unggulan</h2>
      <div className="product-grid">
        {products.length === 0 && <p>Tidak ada produk ditemukan.</p>}
        {products.map((p) => (
          <article
            key={p.id}
            className={`product ${p.featured ? "featured" : ""}`}
          >
            {p.image && <img src={p.image} alt={p.name} />}
            <div className="product-body">
              <h3>{p.name}</h3>
              <p className="desc">{getPlainText(p.description)}</p>
              <p className="price">Rp {p.price}</p>
              <div className="product-actions">
                <a
                  className="btn"
                  href={`https://wa.me/6287714066934?text=${encodeURIComponent(
                    `Halo Yogz Parfume, saya tertarik membeli produk: ${
                      p.name
                    } (${
                      p.category || "kategori tidak ada"
                    }) - Berapa harganya?`,
                  )}`}
                >
                  Beli via WhatsApp
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
