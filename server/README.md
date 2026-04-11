# RunTrip Server

## 목표

RunTrip 서버는 관광공사 Open API 데이터를 받아 러닝 코스 생성, 추천, 캐시, 사용자 기록 관리를 담당합니다. Spring WebFlux 기반 비동기 처리를 우선으로 고려합니다.

## 주요 책임

* 관광공사 Open API 연동
* 위치 기반 관광지 목록 조회
* 러닝 코스 자동 생성
* 사용자 코스 기록 저장
* 안전/거리/고도 정보 계산
* 캐시 관리 (Redis 권장)

## API 설계 (예시)

### 1. 관광지 목록 조회

`GET /api/places?lat={lat}&lng={lng}&radius={km}&category={category}`

응답:
* 관광지 목록
* 카테고리, 위치, 이미지, 설명

### 2. 코스 생성

`POST /api/courses/generate`

요청 예시:
```json
{
  "startLat": 37.5665,
  "startLng": 126.9780,
  "theme": "nature",
  "radiusKm": 5,
  "maxPlaces": 5
}
```

응답:
* 코스 경로
* 총 거리, 예상 시간, 고도 변화
* 추천 관광지 순서
* 포토 스팟 / 편의시설 정보

### 3. 코스 상세 조회

`GET /api/courses/{courseId}`

### 4. 사용자 기록 저장

`POST /api/users/{userId}/records`

요청 예시:
```json
{
  "courseId": "abc123",
  "distanceKm": 7.2,
  "durationMin": 56,
  "date": "2026-04-10"
}
```

### 5. 추천 코스 조회

`GET /api/recommendations?theme={theme}&lat={lat}&lng={lng}`

## 데이터 모델

### 관광지 (Place)

* place_id
* name
* category
* latitude
* longitude
* description
* image_url
* safety_score
* accessibility_info

### 러닝 코스 (Course)

* course_id
* name
* theme
* start_latitude
* start_longitude
* distance_km
* estimated_minutes
* elevation_gain
* waypoints
* created_at

### 사용자 기록 (RunRecord)

* record_id
* user_id
* course_id
* distance_km
* duration_min
* date
* notes

## 확장 계획

* Redis 캐시: 관광지 조회 + 추천 결과
* TSP 변형 / heuristic 기반 코스 생성
* 지도 API, 날씨 API, 고도 API 추가 연동
* 이벤트 / 챌린지 API
