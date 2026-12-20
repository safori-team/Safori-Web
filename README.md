# Safori 소개 사이트

팀 Caring의 시니어 정서 케어 서비스 **Safori**를 소개하는 한국어 사이트입니다.
2026-12 피그마 개편 시안(파일 `U98sqUeTV3ekaC4z3NTtXj`, 섹션 "261206")을 기준으로 구성했습니다.

## 기술 스택

- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS v4
- 폰트: Pretendard Variable (`pretendard` 패키지, dynamic subset)

## 로컬 실행

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 프로덕션 빌드
```

## 구성

| 경로 | 컴포넌트 | 문구 | 내용 |
| --- | --- | --- | --- |
| 공통 | `components/site-header.tsx` · `site-footer.tsx` | `lib/content.ts` | 떠 있는 헤더(스크롤 시 상단 고정) · 문의 및 서비스 링크 푸터 |
| `/` | `components/home/*` | `lib/home-content.ts` | 히어로 · 시작하기 · 기능 캐러셀 · 감정 6종 |
| `/about` | `components/about/*` | `lib/about-content.ts` | 사포리 소개 · 기능 패널 3종 |
| `/guide` | `components/guide/*` | `lib/guide-content.ts` | 사용 가이드 4개 주제 × 3단계 |
| `/institution` | `components/institution/*` | `lib/institution-content.ts` | 기관용 서비스 (계정 3종 · 4단계 흐름 · 역할별 패널) |
| `/institution/guide/{org,worker,guardian}` | `components/institution-guide/*` · `components/image-panel.tsx` | `lib/institution-guide-content.ts` | 기관·담당자·보호자 가이드 |
| `/team` | `components/team/*` | `lib/team-content.ts` | 팀 카드 캐러셀 (실명·사진 미노출, 역할만) |
| `/demo` | `components/demo.tsx` | `lib/content.ts` | 앱 시연 영상 |

### 문구 수정

화면에 나오는 글은 각 페이지의 `lib/*-content.ts`에 모여 있습니다.
컴포넌트를 건드리지 않고 이 파일만 고치면 됩니다.

문의 이메일은 `lib/content.ts`의 `site.email`에 있으며 푸터에 노출됩니다.

### 공개 범위

대외 공개용이므로 발표자료의 다음 내용은 의도적으로 제외했습니다.

- 통계·성능·테스트 지표 (자살률, E2E/단위 테스트 건수, 응답 속도, STT 정확도 등)
- 시장 규모(TAM·SAM·SOM), 세션당 원가·매출, 기관 구독가
- 실증 계획, KPI, 멘토링 내역, 상세 기술 스택
- 팀원 개인 실명과 역할

## 에셋

`public/assets` 아래 폴더는 페이지별로 나뉩니다 (`brand`, `main`, `about`, `guide`, `institution`, `institution-guide`).
피그마 시안에서 내보낸 SVG와 2배 해상도 WebP입니다. 패널 이미지(`*-full.webp`)는 글자 자리를
비워 두고 HTML 텍스트를 위에 얹으며, 좁은 화면에서는 그림 부분만 자른 `*-crop.webp`를 씁니다.

| 파일 | 용도 |
| --- | --- |
| `safori-logo.png` · `safori-logo-dark.png` · `dorani.png` | 이전 사이트 에셋 (README·외부 공유용으로 보관) |
| `media/safori-demo.mp4` | 공개용 앱 시연 영상 (개인정보 가림 처리, 1280×720, H.264/AAC) |
| `media/safori-demo-poster.jpg` | 시연 영상의 6초 지점에서 추출한 표지 |

## 배포

### Vercel (기본)

프레임워크는 자동으로 Next.js로 감지되며 별도 설정이 필요 없습니다.

```bash
npx vercel --prod
```

### GitHub Pages

`.github/workflows/deploy-pages.yml`이 이 브랜치에 푸시될 때마다 정적 빌드 후
Pages로 배포합니다.

**최초 1회 수동 설정이 필요합니다.** 저장소 Settings → Pages → Source를
**GitHub Actions**로 지정하세요. 워크플로 토큰에는 Pages 사이트를 생성할 권한이
없어(`Resource not accessible by integration`) 자동 활성화가 되지 않습니다.
설정 후 Actions 탭에서 워크플로를 재실행하면 배포됩니다.

주소: `https://www.safori.cloud`

커스텀 도메인은 루트로 서빙되므로 basePath를 쓰지 않습니다.
`public/CNAME`이 빌드 결과에 포함되어 Pages가 도메인을 인식합니다.

| 변수 | 값 | 역할 |
| --- | --- | --- |
| `STATIC_EXPORT` | `true` | `output: "export"` 정적 내보내기 |
| `NEXT_PUBLIC_BASE_PATH` | (없음) | 하위 경로 배포로 되돌릴 때만 `/Safori-Web` 지정 |

### DNS (Cloudflare)

| 호스트 | 타입 | 값 | 프록시 |
| --- | --- | --- | --- |
| `www` | CNAME | `safori-team.github.io` | DNS only |
| `@` | A | `185.199.108.153` ~ `185.199.111.153` (4건) | DNS only |

인증서 발급이 끝나기 전에 Cloudflare 프록시(주황 구름)를 켜면 발급이 실패합니다.
프록시를 쓰려면 발급 완료 후 SSL/TLS 모드를 **Full (strict)** 로 두고 켜세요.

> `next/image`는 `unoptimized` 모드에서 basePath를 자동으로 붙이지 않습니다.
> `public/` 아래 파일을 참조할 때는 반드시 `lib/content.ts`의 `asset()`을 거치세요.
