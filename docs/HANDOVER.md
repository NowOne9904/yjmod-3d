# YJMOD 3D 서버 컨피규레이터: 가이드라인 · 인수인계서

작성일: 2026-12-14 · 작성 기준: 2026-12-14 최종 라이브 반영분

이 문서는 3D 컨피규레이터를 처음 맡는 사람이 바로 이어서 작업할 수 있도록 정리한 것입니다. 앞부분은 지켜야 할 규칙(가이드라인), 뒷부분은 작업 방법과 현재 상태(인수인계)입니다.

---

## 1. 한눈에 보기

| 항목 | 내용 |
|---|---|
| 저장소 | GitHub `NowOne9904/yjmod-3d` |
| 라이브 브랜치 | `YJMOD` (GitHub Pages가 이 브랜치를 그대로 서비스) |
| 라이브 주소 | https://nowone9904.github.io/yjmod-3d/index.html |
| 작업(미리보기) 브랜치 | `claude/3d-real-parts` |
| 미리보기 주소 | `https://raw.githack.com/NowOne9904/yjmod-3d/<커밋 전체 SHA>/index.html` |
| 로컬 작업 폴더 | `C:\Users\YJMOD\yjmod-work\yjmod-3d` |
| 기술 | 순수 HTML · CSS · JS + three.js 0.169 (CDN, 빌드 도구 없음) |
| 3D 단위 | 1 = 100mm. 실제 부품 모델은 GLB(형상만), 재질은 코드에서 지정 |

---

## 2. 가이드라인 (반드시 지킬 것)

### 2.1 운영 규칙
- **라이브 반영은 담당자(사용자)의 명시적 승인 후에만.** 승인은 그 묶음에만 해당합니다. 다음 변경은 다시 승인받습니다.
- 승인 전에는 미리보기 링크로 보여 줍니다. 링크는 **브랜치 이름이 아니라 커밋 SHA로 고정**합니다. 브랜치 링크는 CDN 캐시 때문에 옛 화면이 뜹니다.
- yjmod.kr 본 사이트의 PHP, 서버 설정, 공통 헤더 · 푸터 · 메뉴는 수정하지 않습니다.
- 제품 사양, 성능 수치, 냉각 효율을 지어내지 않습니다. 근거가 없는 것은 넣지 않고 담당자에게 확인합니다.
- 3D 화면 안내 문구("3D 시뮬레이션은 참고용으로, 실제 제품의 외형 · 부품 배치와 다를 수 있습니다")는 유지합니다.

### 2.2 담당자가 정한 표현 규칙
- **워터블럭은 해당 부품의 쿨링이 '커스텀 수냉'일 때만** 실물(Alphacool ES · EK) 모델로 나옵니다. 일체형(AIO) · 공냉에서는 나오지 않습니다.
- **메인보드 모델은 원본 그대로** 씁니다. 소켓 · DIMM 슬롯 · PCIe 슬롯 · VRM만 빼고, 그 자리는 컨피규레이터가 자체적으로 그립니다. 배치는 대략 맞으면 됩니다("어차피 예시").
- **GPU 외 부품은 종류마다 모델 하나**만 씁니다(메모리 · SSD · NIC · PSU 등). GPU는 카드별 블록을 씁니다.
- **배관은 깔끔하게.** 호스끼리 겹치거나 부품을 관통하면 안 됩니다. 서버는 아크릴 하드라인을 쓰지 않습니다. 검은색 소프트 호스(16/10, 코드 `HOSE_R = 0.08`, `M.hose`)로 그립니다.
- 소스 모델에 기판(PCB)이 들어 있으면 그 기판을 그대로 씁니다. 코드로 판을 새로 그리지 않습니다.
- 작은 하드웨어(메모리 · NIC · 칩)는 **폴리곤 감소(decimate)를 하지 않습니다.** 감소하면 형태가 깨집니다(담당자가 지적한 문제).
- 케이스 패널의 둥근 구멍은 외장 라디에이터 호스 통과용입니다. 호스는 그 구멍으로 지나가게 합니다.
- 서버 PSU는 뒤쪽에 둡니다.
- 6U 팬 벽은 **맨 아래 한 줄만** 팬 · 라디에이터를 둡니다(윗칸은 타공 막음판). 라디에이터를 위아래로 겹쳐 쌓지 않습니다.
- 조립형 2U는 GPU 최대 3장입니다. 4장 2U는 베어본 2U입니다.
- 미들 · 풀 타워는 실제 케이스처럼 보드가 오른쪽 벽, 왼쪽이 열린 면입니다(코드 `MIR`, `root.scale.x = -1`).

### 2.3 모바일 · 폴더블 규칙
- 세로 휴대폰: 지도 앱 방식입니다. 3D가 화면 전체에 고정되고, 아래 시트(`.panel`)를 끌어 올립니다(높이 0.34 / 0.56 / 0.9에 붙음). 시트 높이에 맞춰 `YJ3D.sheet(px)`로 3D 시점을 위로 밀어 줍니다.
- 휴대폰에서는 요약 수치(KPI)를 마지막 단계에서만 보여 줍니다. 치수 표시는 기본으로 꺼 둡니다.
- 가로 휴대폰 · 펼친 폴더블(넓은 터치 화면): 3D와 패널을 좌우로 나란히 놓습니다.
- iOS에서 확대되지 않도록 입력 글자 크기는 16px 이상입니다.
- 화면 폭이 바뀌면 카메라를 다시 맞춥니다(640px 미만은 화면 비율에 맞춰 맞춤).
- 확인은 Playwright 가상 화면 크기로만 했습니다. 실제 아이폰 Safari · 폴더블 기기에서는 확인하지 않았습니다.

### 2.4 성능 규칙
- 3D는 바뀐 것이 있을 때만 다시 그립니다(`dirty`). 카메라만 움직일 때는 그림자 맵을 다시 계산하지 않습니다(`camDirty`). 부품이 바뀌면 다시 계산합니다(`sceneDirty`).
- **회전 중에 화질을 낮추는 방식(AO 끄기 등)은 쓰지 않습니다.** 셰이더가 새로 컴파일되면서 오히려 끊깁니다(2026-12-14에 시도했다가 되돌림).
- 첫 화면 뒤에는 나머지 모델을 미리 받습니다. GLB 해석은 메인 스레드에서 50 ~ 280ms가 걸리므로, **사용자가 화면을 돌리는 동안(마지막 조작 후 1.2초)은 미리 받기를 멈춥니다.**
- 좌우 반전 형상(`geo.m`)은 미리 만들지 않고 처음 쓸 때 만듭니다.
- 같은 형상 · 같은 재질은 `InstancedMesh`로 묶습니다(`add` → `flush`). 새 부품도 `addPart`로 넣으면 자동으로 묶입니다.
- GLB는 압축하지 않은 상태입니다(gltf-transform 실행이 막혀 있었음). 부품 하나에 보통 0.2 ~ 1MB입니다.

---

## 3. 파일 구조

```
index.html              페이지 + 3D 코드 전체(인라인 module 스크립트, 약 4,100줄)
js/configurator.js      단계 · 선택지 · 가격 외 로직, 제품 목록(GPUS, CPUS, SSDS, HDDS, NETS…)
css/configurator.css    화면 스타일(모바일 시트 포함)
models/*.glb            실물 부품 · 섀시 모델(형상만)
img/                    형태 선택 카드 · 추천 제품 이미지 · 브랜드 로고
tools/blender/          Blender → GLB 변환 스크립트(export2.py)와 부품별 설정(roles/*.json)
tools/test/             검사용 스크립트(배관 겹침 검사 · 스크린샷 · 프레임 측정)
docs/HANDOVER.md        이 문서
```

### index.html 안의 주요 위치(함수 이름으로 검색)
| 이름 | 역할 |
|---|---|
| `PART` | 부품 GLB 등록표(키 → 파일, 회전 행렬 `mat`, `raw`) |
| `REAL` | 섀시 GLB(타워 `tw`, 4U `d4`, 2U `d2`) |
| `NOVA` | 외장 라디에이터(Nova 1080) |
| `partGeo(key)` | 부품 형상을 돌려줌. 아직 안 받았으면 받기 시작하고 `null` |
| `addPart(geo, {역할: 재질}, 행렬)` | 실물 부품을 장면에 추가 |
| `M` | 재질 모음(`M.chrome`, `M.steel`, `M.black`, `M.hose` …) |
| `ES_GPU` | GPU별 ES 블록 위치 · 포트 · 기판 치수표 |
| `gpu()` | GPU 그리기(공냉 · AIO · ES 블록) |
| `cpuWater()` | CPU 워터블럭 선택(EK 7529 / EK sTR / ES Jet 2U / ES Jet 1U) |
| `cpuAirServer()` | 서버 공냉 쿨러(J10, S6) |
| `topRadiator()` | 타워 상부 라디에이터 |
| `buildTower` · `buildTowerReal` | 미들 타워(코드로 그림) · 풀 타워(실물 섀시) |
| `buildRack` | 베어본 랙(2U · 4U · 6U) |
| `buildRackDIY` | 조립형 랙(2U · 4U · 6U) |
| `hardline()` · `route()` | 배관 그리기 · 경로 찾기 |
| `gpuManifold()` · `distroPlate()` | GPU 배관 분배(레일 · ES Distro Plate C5) |

---

## 4. 배포와 되돌리기

### 4.1 미리보기
```powershell
cd C:\Users\YJMOD\yjmod-work\yjmod-3d
git switch claude/3d-real-parts
# 수정 후
git add index.html js css models
git commit -m "변경 내용"
git push origin claude/3d-real-parts
git rev-parse HEAD   # 이 SHA로 미리보기 링크를 만듦
```
- `index.html` 안의 캐시 무효화 문자열 `?v=20261214t`(CSS · JS 링크)을 바꿀 때마다 새 값으로 올립니다.
- raw.githack은 처음 한 번 "Open the page" 안내가 뜹니다.

### 4.2 라이브 반영(승인 후)
```powershell
git fetch origin YJMOD
git merge-base --is-ancestor origin/YJMOD HEAD   # 오류 없으면 앞으로 감기 가능
git push origin HEAD:YJMOD
```
- 1분 안팎이면 GitHub Pages에 반영됩니다. 라이브 HTML에 새 캐시 문자열이 보이는지 확인합니다.
- 라이브 페이지에서 콘솔 오류와 404(빠진 모델)가 없는지 확인합니다.

### 4.3 되돌리기
- 직전 라이브 커밋으로 되돌립니다(되돌린 것도 다시 앞으로 감을 수 있음).
```powershell
git push --force-with-lease origin <이전 라이브 SHA>:YJMOD
```
- 최근 라이브 기록: `6dcf425` → `bc89309` → `1d30206` → H100 블록 · 듀얼 EPYC ES Jet 2U 반영(현재). 현재 라이브 SHA는 `git log -1 origin/YJMOD`로 확인합니다.
- 기록을 남기고 싶으면 `git revert <커밋>` 후 다시 4.2로 올립니다.

---

## 5. 새 3D 모델 넣기

### 5.1 원본 모델 위치(담당자 PC)
- 새 모델을 받는 폴더: `C:\Users\YJMOD\Documents\Codex\2026-12-03\referenced-chatgpt-conversation-this-is-an\outputs`
- 이전 모델 묶음:
  - `C:\Users\YJMOD\Documents\Codex\2026-12-03\https-nowone9904-github-io-yjmod-3d\outputs` (Alphacool 공식 SKU 묶음)
  - `E:\1-5. 기타자료 (구)\1. 3D_Modeling` (Alphacool 계열, `4. Server` = 섀시 · 메모리 · NIC · PSU · 스토리지, `5. CPU_WaterBlock`)
- 사용권: 웹 사용은 담당자가 모델별로 허락한 것만 씁니다. Alphacool 외 브랜드(EK, Dynatron, Supermicro, ASUS, GIGABYTE 등)도 담당자 승인 후 넣었습니다.

### 5.2 변환(Blender → GLB)
- Blender 5.3: `C:\Program Files\Blender Foundation\Blender 5.3\blender.exe`
```powershell
& "C:\Program Files\Blender Foundation\Blender 5.3\blender.exe" -b "원본.blend" --python tools\blender\export2.py -- models\새모델.glb tools\blender\roles\새모델.json
```
- 설정 파일(roles json) 항목:
  - `roles`: 재질 이름 정규식 → 역할 이름(예: `nickel`, `steel`, `dark`). 코드에서 역할마다 재질을 줍니다.
  - `default`: 어느 역할에도 안 맞는 재질의 역할.
  - `drop` · `dropObj`: 뺄 재질 · 오브젝트(메인보드의 소켓 · DIMM · PCIe 슬롯 등).
  - `map`: Blender 좌표(mm) → 코드 좌표 변환 행렬(3행 4열). 행렬식이 음수면 삼각형 방향을 자동으로 뒤집습니다.
  - `tris`: 목표 삼각형 수. 작은 부품은 감소하지 않도록 아주 크게(예: 1e7) 둡니다.
  - `noBevel`: 베벨 모디파이어를 끄고 내보냄.
- 기존 설정(`tools/blender/roles/*.json`)을 복사해서 시작하는 것이 빠릅니다. 메인보드는 `w790.json` · `mz73.json`, 워터블럭은 `ek7529.json`, 공랭 쿨러는 `s6.json`을 참고하세요.

### 5.3 코드에 등록
1. `PART` 표에 한 줄 추가: `키: { url: 'models/새모델.glb', raw: true },` (`raw`는 원점을 옮기지 않음)
2. 쓰는 자리에서 `const g = partGeo('키'); if (g) addPart(g, { 역할: M.재질 }, 위치행렬);`
3. 모델이 아직 안 받아졌으면 `partGeo`가 `null`을 돌려주고, 받아지면 자동으로 다시 그립니다. 그 사이 대체 형상(기존 코드 모양)이 보이도록 `else`를 남겨 둡니다.
4. 워터블럭은 포트 위치를 `[{ p: 입구 위치, d: 방향 }, { p: 출구 위치, d: 방향 }]`로 돌려줘야 배관이 이어집니다. 순서는 [IN, OUT]입니다.

### 5.4 슬롯 · 두께 규칙
- GPU 블록은 1슬롯(20mm 피치)이 기본입니다. 1슬롯 블록이 있는 GPU는 `js/configurator.js`의 GPU 항목에 `es1: true`가 붙어 있고, 수냉이면 1슬롯 간격으로 배치합니다.
- PRO 6000 Workstation 블록(5100182)은 1.5 ~ 2슬롯입니다.
- 조립형 2U에 들어가는 GPU는 1슬롯 카드만입니다(허용 목록: `r5090, r4090, a6000ada, pro6000se, pro6000q, pro5000, l40s, pro4500, h200, h100`).
- 새 GPU 블록은 `ES_GPU` 표에 기판 범위(`pcb`), 브래킷 위치(`bx`), 포트(`px`, `pz`, `ports`) 등을 모델에서 재서 넣습니다.
- 공간 확인: GPU 위 여유는 실물 블록 윗면(`GPU_TOP`)으로 계산합니다. 공랭 쿨러는 케이스 높이(`hh`)가 부족하면 그리지 않습니다(S6는 4U 이상).

### 5.5 충돌(겹침) 검사
1. 검사용 페이지 만들기: `python tools\test\mkdbg2.py` 실행(저장소 폴더에서). `dbg.html`이 생깁니다. 이어서 `controls = new OrbitControls(camera, canvas);` 줄 다음에 아래 한 줄을 넣습니다.
   ```js
   window.__CAM = camera; window.__CTL = controls; window.__R = renderer; window.__SC = scene;
   ```
   **index.html을 고칠 때마다 dbg.html을 다시 만들어야 합니다.** 안 그러면 예전 코드로 검사합니다. `dbg.html`은 커밋하지 않습니다.
2. 배관 겹침 검사: Playwright로 `tools/test/sweepNB.js`(랙) · `sweepTW.js`(타워) · `sweep2u.js`(2U) · `sweepEK.js`(6900P) 실행. 결과에서 숫자만 나오면 겹침 없음, 목록이 나오면 겹친 호스 쌍과 위치입니다. 페이지 오류(`errs`)도 함께 나옵니다.
   - 스크립트는 로컬 파일을 `http://yj.test/`로 서비스합니다(서버 실행 불필요). 저장소 경로가 스크립트 안에 적혀 있습니다.
3. 눈으로 확인: `shotEK2.js`를 복사해 구성 · 시점만 바꿔 스크린샷을 찍습니다. 화면 가운데를 가리는 부품이 많으므로 `내부` 버튼을 누르거나 카메라를 직접 옮깁니다.
4. 성능: `fps3.js`는 회전 중 프레임당 삼각형 · 그리기 호출 수를 잽니다. 헤드리스 브라우저의 프레임 시간은 의미가 없으므로, 실제 끊김은 GPU가 있는 브라우저에서 드래그하며 30ms 넘는 프레임 수로 봅니다.

---

## 6. 현재 모델 ↔ 제품 대응표

### GPU 워터블럭(커스텀 수냉일 때)
| 제품(코드 ID) | 모델 |
|---|---|
| RTX 5090 (`r5090`) | Alphacool ES RTX 5090 10292 |
| RTX 4090 (`r4090`) | Alphacool ES RTX 4090 13395 |
| RTX PRO 6000 Workstation (`pro6000`) | Alphacool ES 5100182 |
| RTX PRO 6000 서버 · Max-Q · PRO 5000 (`pro6000se`, `pro6000q`, `pro5000`) | Alphacool ES 19450 |
| RTX PRO 4500 (`pro4500`) | Alphacool ES 5100422 |
| RTX PRO 4000 (`pro4000`) | Alphacool ES 5100408 |
| H200 NVL (`h200`) | Alphacool ES H200 NVL 10275 |
| RTX 6000 Ada · L40S (`a6000ada`, `l40s`) | Alphacool ES RTX 6000 Ada 13725 |
| H100 NVL (`h100`) | Alphacool ES H100 PCIe 80GB 13844 (담당자 결정: NVL 카드에 그대로 씌움) |
| L4 · RTX 5000 Ada | 실물 블록 없음(코드 모양) |

### CPU 쿨링
| CPU | 커스텀 수냉 | 공냉 |
|---|---|---|
| Xeon 6 6980P · 6972P (LGA7529) | EK-Pro CPU WB 7529 Nickel + Inox | 코드 모양 |
| Xeon 6 6767P (LGA4710) | ES Jet 1U 10229 (2U 블록이 LGA4710을 지원하지 않음) | Dynatron S6-4710 (4U 이상) |
| Xeon w9-3595X (LGA4677) | ES Jet LGA4677 2U 13090 | 코드 모양 |
| EPYC 9005 1 · 2소켓 (SP5) | ES Jet 2U 10228 + SP5 브래킷 13538 | Dynatron J10 (베어본) |
| Threadripper PRO 9995WX · 9975WX (sTR5) | EK-Pro CPU WB sTR | 코드 모양 |
- ES Jet 2U는 IN과 OUT이 26.5mm 떨어져 있어 놓는 방향이 배관에 영향을 줍니다. 조립형 2소켓은 180°(OUT 앞쪽), 베어본은 `jetRy` 90°(OUT이 소켓 줄 방향)로 돌려 IN · OUT 세로 배관이 겹치지 않게 했습니다.
- `dynatron-cp-7529.glb`(Dynatron CP-7529)는 EK 7529로 바뀌어 지금은 쓰지 않습니다. 파일과 등록은 남아 있습니다.

### 메인보드(원본 모델, 소켓 · 슬롯 제외)
| 조건 | 모델 |
|---|---|
| 조립형 랙 · EPYC 1소켓 | GIGABYTE MZ33-AR1 |
| 조립형 랙 · EPYC 2소켓 | GIGABYTE MZ73-LM2 |
| 조립형 랙 · Xeon 6 6767P 1소켓 | Supermicro X14SBI-TF |
| 조립형 랙 · Xeon 6 6900P | Supermicro X14SBH-AP |
| 조립형 랙 · Xeon w9-3595X | ASUS Pro WS W790E-SAGE SE |
| 조립형 랙 · Threadripper PRO | ASUS Pro WS WRX90E-SAGE SE |
| 베어본 · Xeon 6 6900P 2소켓 | Supermicro X14DBG-AP (단품 판매 안 함, 화면 예시) |
| 그 외(베어본 나머지 · 타워) | 코드로 그린 보드 |

### 그 외 부품
| 부품 | 모델 | 쓰는 곳 |
|---|---|---|
| 메모리 | Supermicro DDR5 RDIMM 64GB | 모든 DIMM |
| U.2 SSD | Samsung PM1743 | 모든 U.2 베이 |
| HDD 16TB | Seagate Exos X18 | `h16` |
| HDD 24TB | Seagate Exos X24 ST24000NM007H (SAS) | 24TB |
| NIC 100G | NVIDIA ConnectX-7 MCX713106AS | 100G, 2U 제외 |
| PSU | Supermicro PWS-2K08A-1R (CRPS) | 베어본만(타워 · 조립형은 일반 ATX 상자) |
| 리저버 | Alphacool ES Reservoir 1U DDC 15377 + DDC 펌프 상자 | 모든 랙 |
| 리저버(타워) | Alphacool DDCzero Flat | 타워 |
| 팬 | Alphacool Core Stealth 120mm | 수냉 팬 |
| 퀵 커넥터 | Alphacool ES BLH1A QDC | 2U 뒷면 |
| 분배판 | Alphacool ES Distro Plate Parallel C5 13024 | 조립형 4U · 6U, ES 카드 4장 이하 |
| 외장 라디에이터 | Alphacool NexXxoS Nova 1080 | GPU 4장 이상 수냉 |
| 섀시 | Alphacool ES 2U · 4U, 풀 타워 | 2U · 4U 랙(베어본 포함), 풀 타워 |

---

## 7. 남은 일 · 미결 사항

### 7.1 결정된 사항(2026-12-14)
- 모델은 예시이므로 호환성을 너무 따지지 않고, 같은 종류는 한 모델로 통일합니다.
- H100: 카드는 H100 NVL 그대로 두고 H100 PCIe 80GB 블록(13844)을 씌웁니다(1슬롯, 조립형 2U 허용 목록에도 추가).
- ES Stream 1U(13726, LGA4677): 쓰지 않습니다. LGA4677은 ES Jet 2U(13090)로 통일되어 있습니다.
- 듀얼 EPYC: 싱글과 같은 ES Jet 2U(10228)로 통일했습니다.
- 베어본 듀얼 EPYC 보드: 지금 보드(코드로 그린 보드)를 유지합니다.

- 베어본: 2U(카드를 눕혀 장착)도 4U · 6U와 같은 실물 ES GPU 블록을 쓰고, 좌 · 우 카드 묶음 앞의 세로 터미널 블록으로 묶습니다. 4U · 6U는 GPU 위의 전원 모듈을 '내부' 보기에서 상판처럼 숨겨(`LID`) 아래 워터블럭이 보이게 했습니다.

### 7.2 남은 일

| 항목 | 상태 |
|---|---|
| 베어본 듀얼 EPYC 보드 | 코드로 그린 보드 유지(결정). MZ73-LM2는 소켓이 앞뒤 배치라 좌우 배치인 베어본과 맞지 않고, 보드는 블록 · 메모리에 덮여 차이가 거의 안 보임 |
| 베어본 Xeon 6 6700P 2소켓 · 타워 보드 | 맞는 실물 보드 모델 없음 |
| 실물 모델이 없는 부품 | GPU 본체(공냉 카드), 400G NIC, ATX PSU, 타워 공냉 쿨러 |
| 사양 표기 확인 | 100G NIC 문구 "듀얼 QSFP28"과 모델(CX7, QSFP112)이 다름 |
| 전원 켜기(팬 회전) 모드 | 매 프레임 고화질로 그림. 무거운 구성에서 느릴 수 있음 |
| 베어본 4U H200 4장 | 매니폴드 호스 사이가 약 7mm로 가까움(겹치지는 않음) |
| 실제 기기 확인 | 아이폰 Safari · 폴더블 실기기에서는 확인 안 함 |

---

## 8. 자주 걸리는 문제

- **고쳤는데 화면이 그대로**: 브라우저 캐시입니다. Ctrl+F5. 미리보기는 커밋 SHA 링크로 확인합니다. CSS · JS 캐시 문자열(`?v=`)도 올렸는지 봅니다.
- **모델이 안 보이고 코드 모양이 보임**: GLB 404(경로 오타) 또는 아직 받는 중입니다. 브라우저 개발자 도구의 네트워크 탭에서 `.glb`를 확인합니다.
- **모델이 뒤집히거나 옆으로 누움**: roles json의 `map` 또는 `PART`의 `mat` 행렬을 고칩니다.
- **검사 결과가 이상함**: `dbg.html`을 다시 만들었는지 먼저 확인합니다.
- **타워 좌표가 거꾸로 같음**: 타워는 좌우 반전(`MIR`)으로 그립니다. 반전된 장면에서 광선 검사를 할 때는 `root.scale.x`를 잠시 1로 둡니다.
