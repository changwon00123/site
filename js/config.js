// Firebase console > 프로젝트 설정 > 내 앱 > SDK 설정 및 구성에서 복사하세요.
// 설정하기 전에는 같은 브라우저 탭끼리만 작동하는 체험 모드입니다.
export const firebaseConfig = {
  apiKey: '',
  authDomain: '',
  projectId: '',
  storageBucket: '',
  messagingSenderId: '',
  appId: ''
};
export const IS_DEMO = !firebaseConfig.apiKey || !firebaseConfig.projectId;
export const START_COINS=350;
