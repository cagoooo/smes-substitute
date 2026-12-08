/**
 * 🏫 各校自己的帳號設定（範例）
 * 使用方式：複製成 School.local.js、填入本校資料，再 clasp push。
 * School.local.js 已列入 .gitignore，不會上傳到公開 repo；本範例檔不會推到 GAS。
 * 不需要任何預設帳號時，可以完全不建立：初始化名單會用執行者本人當管理員。
 */
var SCHOOL_LOCAL = {
  // 初始化／重建名單時放入的管理員 [姓名, 信箱, "管理員"]
  seedAdmins: [
    ["資訊組長", "it@example.edu.tw", "管理員"]
  ],
  // 試算表選單「授權教學組長為管理員」使用的信箱（留空則跳出輸入框）
  leadAdminEmail: "",
  // 非本校網域的協助帳號：登入時自動加入名單並略過網域檢查（沒有需要請保持空陣列）
  extraRoster: []
};
