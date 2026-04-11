# RunTrip Web

## 목표

RunTrip 웹은 모바일 우선(Mobile First) 반응형 경험을 제공합니다. 사용자는 여행지 추천을 받고, 러닝 테마를 선택하며, 코스를 확인하고 실행할 수 있습니다.

## 주요 화면

1. 홈 화면
   - 위치 기반 관광지 추천
   - 러닝 테마 카드
   - 인기 코스 / 신작 코스

2. 코스 생성 화면
   - 출발 위치 선택
   - 러닝 테마 선택
   - 추천 범위 설정
   - 자동 코스 생성 버튼

3. 코스 상세 화면
   - 거리 / 예상 시간 / 고도 변화
   - 포토 스팟, 편의시설 정보
   - 지도 기반 경로 시각화
   - 공유 버튼

4. 기록 화면
   - 지난 러닝 기록
   - 여행 기록과 연동
   - 거리, 시간, 코스 요약

## 기술 스택 (권장)

* React / Vue / Svelte 중 하나
* CSS-in-JS 또는 TailwindCSS
* 반응형 그리드 + 유연한 네비게이션
* 지도 API 연동 (카카오/네이버)

## mobile-first 구성 요소

* `Header` / `BottomNavigation`
* `CourseCard`
* `CourseDetailPanel`
* `ThemeSelector`
* `MapView`
* `RunHistoryItem`
