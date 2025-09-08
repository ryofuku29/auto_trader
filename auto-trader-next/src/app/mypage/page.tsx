"use client";

import Header from "@/components/Header";
import { useUser } from "../../../hooks/useUser";

export default function MyPage() {
  const { user, isLoading, error, mutate } = useUser(1);

  return (
    <div>
      <Header />
      <h1 className="mb-4">アカウント情報</h1>
      <div>
        {isLoading && <div>loading...</div>}
        {error && (
          <div style={{ color: "crimson" }}>
            Error: {Error instanceof Error ? error.message : String(error)}
          </div>
        )}
        {!isLoading && !error && (
          <div>
            <button
              className="btn btn-sm btn-outline-secondary mt-3"
              onClick={() => mutate()}
            >
              再取得
            </button>
            <div>ユーザーID：{user?.id}</div>
            <div>ユーザー名：{user?.username}</div>
            <div>name：{user?.name}</div>
            <div>email：{user?.email}</div>
          </div>
        )}
      </div>
    </div>
  );
}
