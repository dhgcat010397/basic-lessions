import {
  clearCart,
  removeItem,
  selectCartCount,
  selectCartItems,
  selectCartTotal,
  setQuantity,
} from "./cartSlice";
import { useAppDispatch, useAppSelector } from "../../app/hooks";

const currency = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
});

export function CartSummary() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const count = useAppSelector(selectCartCount);
  const total = useAppSelector(selectCartTotal);

  return (
    <section className="card cart-card" aria-labelledby="cart-heading">
      <div className="card-heading">
        <div>
          <p className="eyebrow">Redux Toolkit slice</p>
          <h2 id="cart-heading">Giỏ hàng ({count})</h2>
        </div>
        {items.length > 0 && (
          <button className="button button-quiet" onClick={() => dispatch(clearCart())}>
            Xóa giỏ
          </button>
        )}
      </div>
      {items.length === 0 ? (
        <p className="muted">Chưa có sản phẩm. Thêm một món từ danh sách bên cạnh.</p>
      ) : (
        <ul className="cart-list">
          {items.map((item) => (
            <li className="cart-row" key={item.id}>
              <div>
                <strong>{item.name}</strong>
                <span className="muted">{currency.format(item.price)}</span>
              </div>
              <div className="quantity-control">
                <button
                  className="icon-button"
                  aria-label={`Giảm số lượng ${item.name}`}
                  onClick={() =>
                    dispatch(setQuantity({ id: item.id, quantity: item.quantity - 1 }))
                  }
                >
                  −
                </button>
                <span aria-label="Số lượng">{item.quantity}</span>
                <button
                  className="icon-button"
                  aria-label={`Tăng số lượng ${item.name}`}
                  onClick={() =>
                    dispatch(setQuantity({ id: item.id, quantity: item.quantity + 1 }))
                  }
                >
                  +
                </button>
                <button
                  className="button button-quiet remove-button"
                  onClick={() => dispatch(removeItem(item.id))}
                >
                  Bỏ
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="cart-total">
        <span>Tổng cộng</span>
        <strong>{currency.format(total)}</strong>
      </div>
    </section>
  );
}
