import React, { useState, useEffect } from "react";
import Loading from "./components/Loading/Loading";
import Toast from "./components/Toast/Toast";

export default function App() {
  const [toast, setToast] = useState({ type: "info", message: "" });
  const [title, setTitle] = useState("");
  const [postId, setPostId] = useState("1");
  const [isLoading, setIsLoading] = useState(true);

  // ✅ تابع صحیح برای هندل کردن تغییر عدد پست
  const handleLoading = (e) => {
    setPostId(e.target.value);
  };

  useEffect(() => {
    setIsLoading(true); // شروع لودینگ هر بار که postId تغییر کنه

    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
      .then((response) => {
        if (!response.ok) throw new Error("خطا در دریافت اطلاعات!");
        return response.json();
      })
      .then((post) => {
        setTitle(post.title); // داده با موفقیت اومده ✅
        setToast({ type: "success", message: "پست با موفقیت بارگذاری شد ✅" });
      })
      .catch((error) => {
        setTitle("");
        setToast({ type: "error", message: error.message });
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [postId]);

  return (
    <div
      className="container"
      style={{ textAlign: "center", marginTop: "80px" }}
    >
      {isLoading ? (
        <Loading />
      ) : (
        <>
          <div>
            <label>PostId :</label>
            <input
              value={postId}
              onChange={handleLoading} // ✅ درست شد
              type="number"
              min="1"
              max="100"
            />
          </div>

          <div>
            <h1>{title}</h1>
          </div>

          <Toast type={toast.type} message={toast.message} />
        </>
      )}
    </div>
  );
}
