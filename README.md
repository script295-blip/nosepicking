# nose-pick-playground

GitHub Pages에 바로 올릴 수 있는 정적 사이트입니다.

## 파일 구조

- `index.html`: 페이지 진입점
- `styles.css`: 전체 레이아웃과 손가락 애니메이션 스타일
- `script.js`: 클릭 시 손가락이 들어갔다 나오는 동작
- `assets/base-photo.png`: 손가락 제거된 배경 사진
- `assets/source-photo.png`: 손가락 오버레이 원본 사진

## GitHub Pages 배포

1. GitHub에서 새 저장소를 만듭니다.
2. 이 폴더를 저장소 루트로 푸시합니다.
3. GitHub 저장소의 `Settings > Pages` 에서 `Source` 를 `GitHub Actions` 로 설정합니다.
4. `main` 브랜치에 푸시하면 `.github/workflows/deploy-pages.yml` 이 자동 배포합니다.

## 첫 업로드 예시

```bash
cd /Users/kimsunwoo/nose-pick-playground
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <YOUR_GITHUB_REPO_URL>
git push -u origin main
```
