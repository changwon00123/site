// 말랑마을 v1.1 — Firebase 웹 앱 설정

export const firebaseConfig = {
  apiKey: "AIzaSyDAzc9-2JnDVIVUrmjv5iXj8ii3WPBZrw0",
  authDomain: "city-7b713.firebaseapp.com",
  projectId: "city-7b713",
  storageBucket: "city-7b713.firebasestorage.app",
  messagingSenderId: "790118156696",
  appId: "1:790118156696:web:2914deb081f6e999ff43ed"
};

export const IS_DEMO = !firebaseConfig.apiKey || !firebaseConfig.projectId;

export const START_COINS = 350;
