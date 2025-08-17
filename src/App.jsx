// src/App.jsx
import { useState } from "react";
import Header from "./Header";
import ProgressProfileCard from "./components/ProgressProfileCard";
import ProfileCard from "./components/ProfileCard";
import StudentRecommendationDashboard from "./components/StudentRecommendationDashboard";

export default function App() {
  const [tab, setTab] = useState("overview"); // overview = 學生學習狀況, profile = 個人檔案

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 w-full bg-gradient-to-b from-[#F7F7F7] to-[#ECECEC]">
        <div className="max-w-[1200px] mx-auto px-4 py-6 space-y-6">
          {/* 頂部分頁 */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setTab("overview")}
              className={`px-4 py-2 rounded-2xl border-2 ${
                tab === "overview" ? "bg-blue-50 text-blue-700 border-blue-300" : "bg-white border-slate-200"
              }`}
            >
              學生學習狀況
            </button>
            <button
              onClick={() => setTab("profile")}
              className={`px-4 py-2 rounded-2xl border-2 ${
                tab === "profile" ? "bg-indigo-50 text-indigo-700 border-indigo-300" : "bg-white border-slate-200"
              }`}
            >
              個人檔案
            </button>
          </div>

          {tab === "overview" ? (
            <>
              {/* 儀表板抬頭：個人＋進度摘要 */}
              <ProgressProfileCard
                name="同學仇"
                avatarUrl="https://placehold.co/160x160"
                stats={[
                  { label: "本週學習時數", value: "3.5 小時" },
                  { label: "完成課程", value: "12" },
                  { label: "連續登入", value: "7 天" },
                ]}
                categories={[
                  { name: "閱讀", progress: 72 },
                  { name: "文法", progress: 45 },
                  { name: "字彙", progress: 58 },
                  { name: "口說", progress: 36 },
                ]}
              />

              {/* 你的原本儀表板（雷達、甜甜圈、推薦） */}
              <section className="bg-white border rounded-2xl shadow-sm">
                <StudentRecommendationDashboard />
              </section>
            </>
          ) : (
            <>
              {/* 個人檔案頁（舊的 ProfileCard） */}
              <ProfileCard
                name="同學仇"
                username="tim1357929"
                email="tim1357929@gmail.com"
                schoolingStatus="其他"
                accountType="學生帳號"
                avatarUrl="https://via.placeholder.com/300"
                onUpgradeTeacher={() => alert("升級為教師帳號（示意）")}
                onEditSchool={() => alert("修改學校（示意）")}
              />
            </>
          )}
        </div>
      </main>
    </div>
  );
}
