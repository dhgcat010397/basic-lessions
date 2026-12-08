import { useAppDispatch } from "../../app/hooks";
import { addItem } from "../cart/cartSlice";
import { useGetProductsQuery } from "./catalogApi";

const currency = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
});

export function ProductCatalog() {
  const dispatch = useAppDispatch();
  const { data: products = [], isLoading, isError, refetch } = useGetProductsQuery();

  if (isLoading) {
    return <p className="status-message" role="status">Đang tải danh mục...</p>;
  }

  if (isError) {
    return (
      <div className="status-message" role="alert">
        Không thể tải danh mục.
        <button className="button button-quiet" onClick={() => void refetch()}>
          Thử lại
        </button>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <article className="card product-card" key={product.id}>
          <div className="product-art" aria-hidden="true">{product.name.slice(0, 1)}</div>
          <h3>{product.name}</h3>
          <p className="muted">{product.description}</p>
          <div className="product-footer">
            <strong>{currency.format(product.price)}</strong>
            <button
              className="button button-primary"
              onClick={() =>
                dispatch(
                  addItem({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                  }),
                )
              }
            >
              Thêm vào giỏ
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
