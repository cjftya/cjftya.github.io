# Jelly Plants

Jelly Plants는 프로젝트 목록을 작은 은하계로 보여 주는 `cjftya.github.io`의 새
루트 페이지예요. 각 프로젝트는 JSON 데이터와 재현 가능한 seed를 바탕으로 절차적으로
생성한 행성으로 표현합니다.

현재 단계는 데이터 검증과 Three.js 렌더링 기반 위에 프로젝트 탐색 흐름까지 구현한
상태입니다. 상단의 은하계 선택기로 독립 프로젝트와 GitHub Pages 아카이브를 오가며,
행성을 선택하면 카메라가 가까이 이동한 뒤 공전 위치를 따라가며, 드래그와 줌은 선택한
행성을 기준으로 동작합니다. 프로젝트 유형, 상태, 기술 스택과 선택적 GitHub 링크도
같은 JSON에서 관리합니다. 닫기, Esc, 빈 공간 선택, 브라우저 뒤로가기로 전체
행성계로 복귀합니다.

배경은 별과 우주 먼지를 각각 한 개의 point field로 렌더링합니다. 서로 다른 깊이와
아주 느린 회전으로 가벼운 시차를 만들며, 은하계별 색·밀도감·움직임은 JSON에서
관리합니다. 어두운 여백에 희미한 보라·청록 성운을 더하며, 시작할 때 한 번 생성하는
512×256 텍스처와 배경 구체 한 개만 사용해요. 실시간 노이즈·추가 조명·후처리는
사용하지 않아요. 작은 별똥별은 PC에서 6–12초, 터치 기기에서 9–16초 대기 후
나타나고, 35–60초 간격으로 긴 꼬리의 유성이 지나가요. 흰 중심과 청보라색 꼬리, 5개 또는 12개의 파편은 같은 삼각형 버퍼를
재사용해 동시에 하나만 표시하며, 생성 시점의 카메라 시야를 기준으로 배치해요.
움직임 줄이기 설정에서는 유성을 표시하지 않아요. 행성의 자전축 방향과 일부 큰
기울기는 seed로 고정하며, 기존 데이터의 자전 속도·정방향/역방향 설정을 유지해요.

먼 배경에는 태양전지판과 안테나가 달린 작은 로우폴리 탐사선이 떠 있어요.
패널과 본체에 면별 명암을 미리 입혀 먼 거리에서도 보이도록 하고, 본체를 하나의 메시로 합치고 작은 신호등만
따로 표현해요. 혜성은 첫 60–100초 후 나타나 18초 동안 천천히 지나가며,
이후에는 100–180초 쉬어요. 꼬리는 고정된 24개 삼각형으로 표현하고, 별똥별과
동시에 나타나지 않아요. UFO는 처음 14–24초 후에 등장하고, 3.6초 동안 완만하게 내려왔다가 가속하며 사라져요. 이후 48–84초 쉬며 다른 천체가 지나가는 중이면 기다려요. 움직임 줄이기 설정에서는 탐사선이 정지하고 유성, 혜성, UFO는 표시하지 않아요.

기본 행성은 이미지 텍스처 대신 seed가 고르는 다섯 가지 절차형 표면 패턴과
조명으로 표현합니다. 행성 사이의 별자리 연결선, 궤도를 흐르는 광점, 생명광과 빛
입자, 작은 위성이 프로젝트를 살아 있는 천체처럼 보이게 하는 **우주 정원** 콘셉트를
만듭니다. 선택한 행성의 색은 라벨·상세 패널·연결선에도 이어집니다. 중심 항성은
은하계별 `starProfile`을 사용해 서로 다른 3단계 대류 무늬, 흐름 속도, 젤리 맥동과
seed 기반 광륜 실루엣을 가집니다.

## 중심 항성 테마

`public/data/projects.json`에서 은하계별로 `starProfile.theme`을 지정해요.

| 은하계 | 테마 | 형태와 움직임 |
| --- | --- | --- |
| Jelly Garden | `solar` | 황금빛 표면의 삼각형 틈으로 핵이 보이고 홍염과 플라스마 조각이 솟았다가 가라앉아요. |
| Pages Archive | `prism` | 은백색 핵을 감싼 보랏빛 결정과 기울기가 다른 두 파편층이 회전해요. |

테마를 생략하면 기존 구형 항성을 표시해요. 행성을 비추는 조명과 항성풍은 기존 설정을 공유해요.
두 항성의 후광은 기존 다면체 두 겹을 그대로 사용해요. 셰이더가 시선과 항성 중심 사이의 거리를 기준으로 밝기를 조절해 표면 근처에서 빛이 강하고 외곽에서는 투명해져요. 별도 블룸이나 블러 패스는 없어요.
시작할 때 움직임 줄이기가 켜져 있으면 회전과 맥동을 멈추고 항성풍을 숨겨요.

새 테마는 `src/data/Project.ts`의 `starThemes`에 이름을 추가하고
`src/solar-system/stars/`에 생성 함수를 작성한 뒤 같은 폴더의 `index.ts`에 등록해요.
독립적으로 회전하는 면들을 `FacetLayer` 단위로 묶으면 은하계를 바꿀 때 `StarLayers`가 이전 메시와 재질을 정리해요.

## 행성 지형 테마

Jelly Garden의 10개 프로젝트(위성 포함)와 Pages Archive의 5개 프로젝트에 모두 테마를 지정했어요. 같은 은하계에서는 테마가 겹치지 않아요.

`public/data/projects.json`에서 프로젝트의 `planet` 안에 `"theme": "crystal"`처럼 지정해요.
테마를 생략하면 기존 다섯 가지 표면 패턴을 사용해요. 등록하지 않은 이름은 데이터 검증 단계에서 잡아요.

| 테마 | 적용 프로젝트 | 지형 |
| --- | --- | --- |
| `crystal` | Veyra View | 자수정 군집과 청록색 결정 |
| `coral` | Virus Sim | 청록빛 표면과 자주색 산호 모양의 돌기 |
| `forest` | Jelly Oasis, Storage Tracking Android | 얕은 물과 모래 해안, 설산과 침엽수 |
| `ice` | Jelly Markdown | 바다 위에 갈라진 얼음판 |
| `xmas` | Jelly Xmas | 세 그룹의 마을과 극지 오두막, 설산, 얼음 호수와 등불 |
| `blossom` | Rainbow | 벚꽃나무와 흩어진 꽃잎 |
| `lava` | Jelly Tracer | 용암 수로와 화산 분화구 |
| `mushroom` | Jelly Sim V1 | 물방울무늬 버섯 군락 |
| `moon` | Callisto | 넓은 충돌 분지와 작은 운석 자국, 완만한 고지대 |
| `machine` | Jelly Keyboard | 금속 패널과 구리색 타워 |
| `islands` | Viola, LLM Android Leak Checker | 푸른 핵 주변에 떠 있는 섬 |
| `storage` | Storage Tracking | 층층이 쌓인 저장 장치와 민트색 회로 |
| `desert` | Uriel | 모래 능선과 피라미드 |

테마는 자체 색상과 고도 분포를 사용해요. 같은 `seed`는 같은 지형을 만들고
`shape.radius`가 전체 크기를 정해요. `shape.roughness`와 `shape.frequency`는 기본 행성에만 적용돼요.
`surface.baseColor`는 라벨과 빛 입자에 사용해요.

행성 대기는 테마별 색으로 가장자리를 밝히고 외곽에서 투명해져요. 테마가 없으면
`surface.baseColor`를 사용해요. 항성을 향한 쪽이 더 밝고, 위성도 부모의 공전을 포함한
실제 위치를 기준으로 계산해요. 선택하거나 포인터를 올리면 강도가 부드럽게 올라가요.
기존 대기 메시 하나를 재사용하며 새 테마의 색은 `src/solar-system/AtmosphereMaterial.ts`에서 지정해요.
결정은 간헐적으로 반짝이고, 용암은 천천히 밝아졌다 어두워져요. 얼음판에는 반사광이 흐르고 부유섬은 섬마다 다른 타이밍으로 오르내려요. Jelly Oasis의 구름은 지표보다 조금 빠르게 돌아요. 장식용 위성에는 크레이터와 바위가 있고 모행성을 향한 면에 모행성 색이 비쳐요.


기존 고리가 있는 여섯 행성에는 네 겹의 띠와 조각 160개를 그려요. 고리마다 띠와 조각을 각각 한 번씩 그리며, 항성 방향과 행성 반지름으로 그림자를 계산해요. `src/planets/PlanetRing.ts`의 `styles`에서 색과 형태, 속도를 정해요. 별도 설정이 없으면 프로젝트 고리색을 따르고, `ring.enabled`가 꺼져 있거나 폭이 0이면 생략해요.

새 테마를 추가하려면 다음 순서로 작업해요.

1. `src/data/Project.ts`의 `planetThemes`에 이름을 추가해요. 타입과 JSON 검증에 함께 반영돼요.
2. `src/planets/themes/`에 `PlanetTheme` 함수를 만들고 같은 폴더의 `index.ts`에 등록해요.
   반지름 1을 기준으로 `shell`로 표면을 만들고 `sites`와 `spire`로 지형을 배치해요.
   불규칙한 면은 바깥에서 보아 반시계 방향으로 `triangle`에 전달해요. 난수는 `world.random()`을 사용해요.
3. 프로젝트에 테마를 지정한 뒤 `npm test -- tests/planet-themes.test.ts tests/projects-file.test.ts`로 확인해요.
   실제 화면에서도 자전 중 고리 간격과 선택 상태의 색을 확인해요.

지형은 생성 시 한 메시로 합쳐져 기존 선택, 자전, 공전, 리소스 해제 경로를 공유해요.

## Jelly Garden

GitHub Pages 저장소 자체를 제외한 공개 저장소를 행성으로 표시합니다.

- Rainbow
- LLM Android Leak Checker
- Jelly Tracer
- Jelly Sim V1
- JellyMarkdown
- Veyra View
- Callisto
- Storage Tracking (PC 본행성 · Android 서브 프로젝트 위성)
- Jelly Keyboard

## Pages Archive

GitHub Pages에서 직접 실행되는 웹 프로젝트를 별도 은하계로 표시합니다.

- Viola
- Uriel
- Virus Sim
- Jelly Oasis
- Jelly Xmas

Pages Archive의 상세 패널은 등록된 `보기`와 GitHub 버튼을 모두 표시합니다. Jelly
Garden은 GitHub 버튼만 표시합니다. 기존 웹 프로젝트의 원본 정적 경로는 아래
레거시 프로젝트 규칙으로 그대로 유지합니다.

### Uriel

알고리즘 선택, 후보·구매 조합과 Worker 기반 백테스트를 제공해요.
화면·분석·Worker 구조와 공식 CSV 갱신 방법은 [Uriel 운영 안내](docs/uriel.md)를 확인해요.

은하계 정보, 프로젝트 링크와 행성 설정은 `public/data/projects.json`에서 관리합니다.

## 레거시 프로젝트

기존 프로젝트 파일은 수정하거나 이동하지 않습니다.

- `/projects/viola/`
- `/projects/weddingcard/`
- `/projects/uriel/`
- 두 프로젝트가 함께 사용하는 `/shared/`

`npm run build`는 루트·Viola·Uriel·Virus Sim·Jelly Oasis를 Vite 멀티 엔트리로
빌드하고, `copy-legacy.mjs`가 이 네 프로젝트를 제외한 `projects/`와 `shared/`를
같은 경로로 복사해요. Wedding Card의 원본 정적 파일과 기존 공개 URL을 유지해요.

## Virus Sim

`/projects/virus-sim/`에서 95종 바이러스의 3D 구조를 관찰하는 v4.9 뷰어예요.
기능 개발은 완료했으며 기존 콘텐츠와 동작의 회귀 방지를 중심으로 유지보수해요.
`npm run dev`로 실행하고 `npx vitest run tests/virus-sim`으로 관련 회귀 테스트를 확인해요.
코드 지도와 데이터·설정 보존 규칙은 [유지보수 안내](docs/virus-sim.md)를 참고해요.

## Jelly Oasis

`/projects/jelly-oasis/`에서 지형, 낮·밤·날씨와 Overgrown Oasis Ruin 랜드마크를
확인할 수 있습니다. `?debug`를 붙이면 후보 위치, 방향, 동선과 검수 카메라를 비교합니다.

- 진입점은 `src/jelly-oasis/main.ts`예요. 초기 URL 설정은 `startupOptions.ts`에서
  한 번 해석하며, 검수용 변형은 개발 모드 또는 `?debug`에서만 적용해요.
- `environment/`는 시간·날씨·하늘·후처리, `landmark/`는 세계수·호수·랜드마크,
  `terrain/`, `vegetation/`, `composition/`, `scenery/`, `meadow/`는 지형과 식생을 관리해요.
- [현재 운영·구조·기본값과 검증 방법](docs/jelly-oasis/README.md)
- [현재 렌더링 최적화와 검증 범위](docs/archive/jelly-oasis/jelly-oasis-performance-v1.md)
- [랜드마크 통합 보고서와 스크린샷](docs/archive/jelly-oasis/jelly-oasis-landmark-integration-v1.md)
- [Blender blockout 원본과 재현 방법](docs/archive/jelly-oasis/jelly-oasis-overgrown-ruin-blockout-v1.md)
- 로컬 서버 실행 후 `npm run qa:landmark`로 브라우저 검수를 재실행합니다(Microsoft Edge 필요).

## Jelly Xmas

`/projects/jelly-xmas/`에서 14명의 SD 캐릭터가 생활하는 겨울 마을을 관찰할 수 있어요. 비공식 비상업적 팬 프로젝트예요.
행성에는 세 그룹을 표현한 광장과 5·5·4개의 등불, 겨울 마을 지붕, 공통 크리스마스 트리를 하나의 저폴리곤 지형 메시로 배치해요. 골드·라벤더·민트 장식은 캐릭터 의상 시안을 참고한 창작 모티프예요. 별도 실시간 조명 없이 창문과 장식의 발광을 표면 셰이더에서 처리해요.
원본 코드는 [apps/jelly-xmas](apps/jelly-xmas/README.md)에 있고, 별도의 Three.js 버전을 사용해요.

```bash
npm ci --prefix apps/jelly-xmas
npm test --prefix apps/jelly-xmas
npm run build --prefix apps/jelly-xmas
```

번들은 `projects/jelly-xmas/bundle.js`에 생성되고 기존 Pages 빌드가 정적 프로젝트로 복사해요.

## 기술 스택

- Vite 8
- TypeScript 6 strict mode
- Three.js
- Zod
- Vitest
- ESLint 10
- Prettier
- GitHub Actions 및 GitHub Pages

루트 탐색과 Jelly Oasis, Virus Sim은 Three.js와 DOM을 사용해요. Uriel은 React를
사용하며, 전체 의존성은 `package.json`을 기준으로 확인해요.

## 개발 환경

- Node.js 22.13 이상
- npm 10 이상
- WebGL을 지원하는 최신 브라우저

패키지 버전은 `package.json`과 `package-lock.json`에 고정되어 있습니다.

## 시작하기

```bash
npm ci
npm run dev
```

Vite가 출력한 로컬 주소를 브라우저에서 엽니다. 개발·미리보기 서버는 기본적으로
`127.0.0.1`에서만 열려요. 같은 네트워크의 기기로 검수할 때만
`npm run dev -- --host 0.0.0.0`으로 접근을 허용해요.

## 품질 검사와 빌드

```bash
npm run lint
npm run format:check
npm run test
npm run build
npm run preview
```

빌드 결과는 `dist/`에 생성됩니다. 결과물에는 새 루트 앱 외에 다음 경로도 포함됩니다.

```text
dist/
├── index.html
├── assets/
├── data/projects.json
├── projects/
└── shared/
```

## GitHub Pages 배포

`.github/workflows/deploy-pages.yml`은 `master`에 push되거나 수동 실행될 때 다음 순서로
동작합니다.

1. checkout 및 Node.js 설정
2. `npm ci`
3. lint, test, build
4. `dist/` Pages artifact 업로드
5. GitHub Pages 배포

Pull Request에서는 lint, test, build까지만 실행하며 실제 배포는 하지 않습니다. 이
저장소는 사용자 루트 Pages 저장소이므로 Vite `base`는 `/`입니다.

최초 병합 전에 저장소 **Settings → Pages → Build and deployment → Source**를
**GitHub Actions**로 설정해야 합니다. 자세한 전환과 롤백 절차는
[docs/migration.md](docs/migration.md)에 있습니다.

## 프로젝트 추가

프로젝트는 TypeScript 코드가 아니라 `public/data/projects.json`에 추가합니다.

1. 영구적으로 사용할 고유 `id`를 정합니다.
2. 프로젝트가 속할 `galaxyId`를 선택합니다.
3. 목록 순서는 배열 위치가 아니라 `order`로 정합니다.
4. 프로젝트 설명, 기술 스택과 `planet` 표현 설정을 입력합니다.
5. Pages Archive의 공개 페이지는 `links.page`에 내부 경로를 입력합니다.
6. `npm run test`로 스키마와 중복 ID를 검사합니다.
7. `npm run dev`로 은하계 전환, 행성과 링크를 확인합니다.

전체 필드와 예시는
[docs/project-data-schema.md](docs/project-data-schema.md)를 참고하세요.

작업별 수정 위치와 앱 간 의존성·빌드 규칙은 [유지보수 지도](docs/maintenance.md)에 있어요.

## 주요 디렉터리

```text
public/data/       배포 시 읽는 프로젝트 JSON
config/            HTML 빌드 진입점 (복사 제외 목록과 공유)
src/shared/        앱 사이의 공용 TypeScript 코드
src/app/           루트 앱 초기화와 생명주기 조정
src/core/          Three.js 장면·카메라·렌더러·입력 기반
src/data/          데이터 타입, 검증, 저장소 추상화
src/planets/       행성 geometry 생성과 결정적 노이즈
src/solar-system/  태양, 궤도, 행성의 장면 객체와 업데이트
src/ui/            HTML 상태 및 선택 패널
src/styles/        전역 스타일
tests/             프로젝트 계약, 렌더 자원, 데이터·알고리즘 회귀 테스트
scripts/           빌드 후 복사, 데이터 관리, QA·모델 제작 도구
docs/              현재 운영 안내와 보존한 검증 기록
projects/          Vite HTML 진입점과 원본 정적 프로젝트
shared/            기존 프로젝트의 공용 스크립트
```

구조와 객체 간 흐름은 [docs/architecture.md](docs/architecture.md)에 설명되어 있습니다.

현재 문서와 과거 검증 기록의 구분은 [문서 안내](docs/README.md)를 참고해요.
