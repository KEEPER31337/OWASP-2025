export const color = {
  primary: '#FF385C',
  
  black: '#222222',
  white: '#FFFFFF',
  
  grayLight: '#DDDDDD',
  grayMedium: '#717171',
};
/*
앱 전역에서 쓰이는 설정값
로직에서도 쓰일 가능성이 있음
styles가 아닌 constants에 놓는 것은 스타일 외의 컴포넌트나 유틸에서도 자유롭게 가져다 쓸 수 있음
테마 시스템과 연동하기 좋음
디자인 토큰 기반으로 관리할 때 편함
styles에 있을 시 사이드 이펙트가 생기기 쉬워 위험함
*/