import { CartSummary } from "../features/cart/CartSummary";
import { ProductCatalog } from "../features/catalog/ProductCatalog";

export function ReduxLabPage() {
  return (
    <>
      <div className="page-heading">
        <p className="eyebrow">INTERACTIVE PLAYGROUND · REDUX TOOLKIT</p>
        <h1>State tập trung.<br /><span>Luồng dữ liệu rõ ràng.</span></h1>
        <p className="hero-description">Danh mục được đọc bằng RTK Query; giỏ hàng dùng slice, typed hooks và selectors.</p>
      </div>
      <div className="redux-layout">
        <section>
          <div className="section-heading compact-heading">
            <div><p className="eyebrow">SERVER STATE · RTK QUERY</p><h2>Danh mục sách</h2></div>
            <span className="live-tag"><i /> QUERY CACHE</span>
          </div>
          <ProductCatalog />
        </section>
        <CartSummary />
      </div>
      <section className="redux-flow">
        <p className="eyebrow">DATA FLOW</p>
        <div className="flow-steps">
          <span>Component dispatch</span><b>→</b><span>Slice reducer</span><b>→</b><span>Store update</span><b>→</b><span>Selector re-render</span>
        </div>
      </section>
    </>
  );
}
