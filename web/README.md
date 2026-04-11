# RunTrip Web

## 개요

`web/` 디렉토리는 RunTrip 프론트엔드 설계와 구현을 위한 공간입니다.
현재는 아래 두 가지가 함께 존재합니다.

- 화면/기능 설계 문서
- React 기반 화면 스캐폴딩 코드

이 README는 `web` 작업을 시작할 때 필요한 설치, 개발 서버 실행, 빌드, 관련 문서 위치를 빠르게 안내하는 목적의 가이드입니다.

## 관련 문서

- 기능 명세: `FEATURE_SPEC.md`
- 와이어프레임: `WIREFRAME.md`
- 홈 화면 low-fidelity: `HOME_LOFI.md`
- 홈 화면 props 초안: `HOME_PROPS.md`
- 컴포넌트 트리: `COMPONENT_TREE.md`
- 에이전트/React 가이드:
  - `../AGENT.md`
  - `../docs/react/README.md`

## 현재 구조

```text
web/
  README.md
  FEATURE_SPEC.md
  WIREFRAME.md
  HOME_LOFI.md
  HOME_PROPS.md
  COMPONENT_TREE.md
  src/
    components/
      home/
      layout/
    pages/
    types/
```

## 개발 전제

현재 저장소에는 `web/src` 기준 React 컴포넌트 구조가 추가되어 있지만,
실제 실행 가능한 웹 앱 런타임(Vite, Next.js, CRA 등)은 아직 완전히 세팅되지 않았을 수 있습니다.

즉, 아래 가이드는 권장 개발 흐름 기준입니다.

- 이미 React 앱이 세팅되어 있다면 그대로 사용
- 아직 세팅이 없다면 먼저 `web` 아래에 React 앱 초기화 필요

## 권장 기술 스택

- React
- TypeScript
- npm
- Vite 또는 Next.js

초기 속도를 고려하면 Vite 구성이 가장 단순합니다.

## 1. 설치

### 루트 기준 의존성 설치

루트 `package.json` 기준으로 설치:

```bash
npm install
```

### `web` 앱이 별도 패키지인 경우

향후 `web/package.json`이 생기면 아래처럼 작업합니다.

```bash
cd web
npm install
```

## 2. 개발 서버 실행

### 루트에서 실행하는 경우

루트에 프론트엔드 실행 스크립트가 연결되어 있다면:

```bash
npm run dev
```

또는

```bash
npm run serve
```

### `web` 디렉토리에서 실행하는 경우

`web/package.json`이 존재하고 해당 스크립트가 정의되어 있다면:

```bash
cd web
npm run dev
```

또는

```bash
npm run serve
```

### `serve`와 `dev` 사용 기준

- `npm run dev`
  - 로컬 개발용
  - HMR, 빠른 확인용
- `npm run serve`
  - 빌드 결과 확인용 또는 프리뷰용
  - 프로젝트 설정에 따라 `vite preview` 또는 정적 서버일 수 있음

권장 순서는 아래와 같습니다.

1. 개발 중에는 `npm run dev`
2. 배포 전 확인은 `npm run build`
3. 빌드 산출물 점검은 `npm run serve`

## 3. 프로덕션 빌드

### 루트 기준

```bash
npm run build
```

### `web` 앱 별도 기준

```bash
cd web
npm run build
```

빌드 결과물은 보통 아래 중 하나로 생성됩니다.

- `dist/`
- `build/`
- `.next/`

현재 `.gitignore`에 빌드 산출물은 제외되도록 설정되어 있습니다.

## 4. 추천 npm scripts

실행 가능한 `web` 앱을 구성할 때는 최소 아래 스크립트를 권장합니다.

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "serve": "vite preview"
  }
}
```

## 5. React 앱 초기화 예시

아직 `web` 런타임이 없다면 Vite 기준으로 아래 순서가 가장 단순합니다.

```bash
npm create vite@latest web -- --template react-ts
cd web
npm install
npm run dev
```

이미 `web/src`에 문서 기반 스캐폴딩 파일이 있으므로,
초기화 후에는 기존 `web/src` 구조와 충돌 여부를 확인하며 병합해야 합니다.

## 6. 구현 우선순위

프론트엔드 구현은 아래 순서를 권장합니다.

1. 홈 화면
2. AI 코스 생성 화면
3. 코스 상세 화면
4. 러닝 진행 화면
5. 마이페이지

## 7. 화면 구현 시 참고 기준

### 홈 화면 작업 시

우선 참고할 파일:

- `HOME_LOFI.md`
- `HOME_PROPS.md`
- `src/types/home.ts`
- `src/pages/HomePageContainer.tsx`
- `src/components/home/HomePage.tsx`

### 구조 작업 시

우선 참고할 파일:

- `COMPONENT_TREE.md`
- `../docs/react/README.md`

## 8. 작업 원칙

- 문서와 코드가 어긋나지 않도록 유지합니다.
- 화면 구조가 바뀌면 관련 markdown 문서도 함께 갱신합니다.
- View Model이 있으면 페이지에서 하드코딩보다 props 연결을 우선합니다.
- 재사용 가능한 컴포넌트는 `components/common` 또는 feature 공통 위치로 정리합니다.
- 한글 문자열은 UTF-8 인코딩을 유지합니다.

## 9. 체크리스트

새 화면 또는 큰 변경 전:

- 관련 기획 문서를 확인했는가
- props/type 문서를 확인했는가
- 현재 실행 가능한 앱 구조인지 확인했는가

변경 후:

- `npm run dev`로 화면 확인
- `npm run build` 성공 확인
- 필요 시 `npm run serve`로 결과 점검

## 10. 현재 상태 메모

- `web/src`에는 홈 화면 중심의 초기 스캐폴딩이 존재합니다.
- 실행 환경은 프로젝트 설정 상태에 따라 추가 정리가 필요할 수 있습니다.
- 인코딩이 깨진 기존 문서들은 점진적으로 UTF-8 기준으로 정리하는 것이 좋습니다.
