import ProjectDetail from "../ProjectDetail";
import cover from "../../assets/image/petmily_Cover.png";
import IMG1 from "../../assets/image/pet1.png";
import IMG2 from "../../assets/image/pet2.png";
import IMG3 from "../../assets/image/pet3.png";
import IMG4 from "../../assets/image/pet4.png";
import IMG5 from "../../assets/image/pet5.png";
import type { ProjectProps } from "../ProjectDetail";

export const petMilyData: ProjectProps = {
  title: "펫밀리",
  description: "개발 중인 반려동물 산책·건강 기록 관리 앱",
  member: "팀 프로젝트",
  detail:
    "펫밀리(Pet + Family)는 반려동물을 가족처럼 돌볼 수 있도록 프로필, 산책 기록, 몸무게·예방접종·병원 검진 기록을 한곳에서 관리하는 Flutter 기반 모바일 앱입니다. 저는 건강기록 기능 전반과 홈 화면, 기록 캘린더, 카카오·네이버 소셜 로그인, 날씨 기반 산책 추천 카드를 맡아 설계·구현했습니다. Jira 이슈 단위로 브랜치를 나누고 Pull Request 리뷰 후 병합하는 방식으로 협업하고 있습니다. 프로젝트 저장소는 팀 협업을 위해 비공개로 운영하고 있어 GitHub 링크는 제공하지 않습니다.",
  period: "2026.06 ~",
  stack: ["Flutter", "Dart", "FireBase", "Figma", "GitHub"],
  myRoles: [
    "건강기록(몸무게·예방접종·병원 검진) 화면 설계 및 데이터 저장 구현",
    "몸무게 그래프 기간 필터·동적 축·적정 체중 확인 모달 구현",
    "홈 화면 V2와 공통 UI 위젯 설계",
    "기록 캘린더 및 병원 검진 기록 연동",
    "Firebase 기반 카카오·네이버 소셜 로그인 구현",
    "날씨·미세먼지 기반 산책 추천 카드 구현",
    "iOS·Android 플랫폼별 적응형 UI 적용",
  ],
  features: [
    "반려동물 프로필 관리",
    "산책 기록과 코스 지도 확인 (네이버 지도)",
    "산책 완료 카드 이미지 저장·공유",
    "몸무게 기록, 기간별 그래프와 적정 체중 확인",
    "예방접종·병원 검진 기록 관리",
    "기록 캘린더 (산책·검진 기록 통합)",
    "날씨·미세먼지 기반 산책 추천",
    "카카오·네이버·Google 소셜 로그인",
  ],
  problemPoints: [
    "산책 기록이 단순한 정보 나열이 아니라 한눈에 확인할 수 있는 형태여야 했습니다.",
    "강아지·고양이 등 종에 따라 필요한 예방접종이 달라, 접종 일정과 날짜를 편리하게 기록·관리할 수 있어야 했습니다.",
    "몸무게, 검진 내역 같은 건강 정보를 번거로운 과정 없이 필요한 정보만 바로 입력할 수 있어야 했습니다.",
    "국내 사용자에게 익숙한 카카오·네이버 로그인이 필요했지만, Firebase Authentication은 두 서비스를 기본 로그인 방식으로 제공하지 않았습니다.",
  ],
  technicalDetails: [
    "Flutter와 Dart 기반의 크로스플랫폼(iOS·Android) 앱 구현",
    "Riverpod으로 화면 상태와 Firestore 실시간 데이터를 관리하고, GoRouter로 화면 이동과 초기 탭 지정 처리",
    "반려동물별 하위 컬렉션(pets/{petId}/checkup_records 등)과 기능별 Repository로 건강 기록 저장 구조 설계",
    "Cloud Functions에서 카카오·네이버 토큰을 확인한 뒤 Firebase Custom Token을 발급해 소셜 로그인 연결",
    "Cloud Functions로 기상청·에어코리아·네이버 Reverse Geocoding API를 묶어 날씨·미세먼지·동네 이름 제공",
    "RepaintBoundary로 산책 완료 카드를 이미지로 변환해 갤러리 저장과 공유 기능 구현",
    "공통 Widget(로딩 표시, 알림창, 하단 알림 등)을 분리하고 플랫폼별 적응형 UI 적용",
    "몸무게 그래프, 예방접종 상세, 기록 캘린더 등 담당 기능에 위젯 테스트 작성",
  ],
  architecture: [
    "lib/features/<기능>/data에 모델·Repository·서비스를, presentation에 화면·위젯·Provider를 두어 계층 분리",
    "data 계층이 presentation을 참조하지 않도록 의존 방향을 한쪽으로 유지",
    "앱 공통 테마와 위젯은 lib/core, 화면 이동 규칙은 lib/app/router에서 관리",
    "테스트 파일은 lib의 경로 구조를 그대로 따라 test 폴더에 배치",
  ],
  improvements: [
    {
      title: "공통 위젯을 활용한 UI 구조 개선",
      before:
        "화면마다 유사한 UI 요소를 개별적으로 구현하면 디자인 변경 시 여러 화면을 반복해서 수정해야 했습니다.",
      after:
        "반복적으로 사용되는 버튼, 입력 영역, 로딩 표시, 알림창을 공통 Widget으로 분리하고, iOS에서는 iOS 스타일로 표시되도록 적응형 위젯을 적용했습니다.",
      result:
        "중복된 UI 코드를 줄이고 화면 간 디자인 일관성과 유지보수성을 높였습니다.",
    },
    {
      title: "기능별 화면 구조 분리",
      before:
        "반려동물 정보, 산책 기록, 건강 관리 등 서로 다른 기능이 함께 구성되면 화면의 목적과 정보 구조가 복잡해질 수 있었습니다.",
      after:
        "건강기록을 몸무게·예방접종·병원 검진 탭으로 나누고, 기록 캘린더에서 검진 항목을 누르면 해당 반려동물의 검진 탭으로 바로 이동하도록 연결했습니다.",
      result:
        "기능별 정보 탐색이 쉬워지고, 이후 새로운 관리 기능을 추가하기 쉬운 화면 구조를 만들었습니다.",
    },
    {
      title: "산책 기록 정보 시각화 개선",
      before:
        "산책 기록을 단순한 텍스트 정보로 제공하면 사용자가 이전 산책 내용을 빠르게 파악하기 어려웠습니다.",
      after:
        "산책 정보를 항목별로 구분하고 코스를 지도로 시각화했으며, 산책 완료 화면을 이미지로 저장·공유할 수 있도록 구성했습니다.",
      result:
        "사용자가 산책 기록을 직관적으로 확인하고 이전 활동과 쉽게 비교할 수 있도록 개선했습니다.",
    },
    {
      title: "산책 기록이 없는 날의 홈 화면 개선",
      before:
        "오늘 산책 기록이 없으면 홈의 '오늘의 산책 요약' 영역이 비어 있어 사용자에게 줄 수 있는 정보가 없었습니다.",
      after:
        "기록이 없는 날에는 현재 위치의 날씨·미세먼지와 비·폭염·한파·바람 기준 산책 추천 문구를 보여주는 카드로 대체했습니다. 위치 권한은 카드 버튼을 눌렀을 때만 요청합니다.",
      result:
        "빈 화면 대신 산책 여부를 판단하는 데 필요한 정보를 제공하고, 권한 요청 시점을 사용자 행동에 맞췄습니다.",
    },
  ],
  troubleshooting: [
    {
      issue:
        "Firebase Console에서 직접 수정한 Firestore Security Rules가 협업 과정에서 사라졌습니다. 로컬 프로젝트의 Rules와 Console의 Rules가 다른 상태에서 다른 팀원의 설정이 배포되면서 기존 규칙이 덮어써진 것으로 판단했습니다.",
      solution:
        "Console에서 개별적으로 관리하던 Security Rules를 로컬 프로젝트의 규칙 파일 기준으로 관리하도록 정리하고, 팀원 간 같은 Rules를 공유한 뒤 배포하도록 작업 방식을 변경했습니다.",
      result:
        "개발자마다 다른 Security Rules를 사용하는 문제를 방지하고, 규칙 변경 이력을 코드와 함께 관리해 설정 충돌을 줄였습니다.",
    },
    {
      issue:
        "몸무게 그래프의 Y축 범위와 간격이 고정되어 있어, 변화 폭이 작으면 그래프가 거의 평평하게 보이고 기록 범위에 따라 추이를 파악하기 어려웠습니다.",
      solution:
        "선택한 기간(기본 기간 또는 직접 지정한 날짜 범위)의 기록만 골라낸 뒤 최솟값과 최댓값으로 데이터 범위를 계산하고, 변화 폭에 따라 Y축 범위와 눈금 간격이 정해지도록 로직을 수정했습니다.",
      result:
        "기록 범위가 달라져도 데이터에 맞는 축이 적용되어 작은 몸무게 변화도 그래프에서 명확하게 확인할 수 있게 되었습니다.",
    },
    {
      issue:
        "Firebase Authentication은 카카오·네이버 로그인을 기본 제공하지 않아, 기존 Firebase 사용자 구조와 소셜 로그인을 연결할 방법이 필요했습니다.",
      solution:
        "앱에서 카카오·네이버 인증을 마치면 Cloud Functions가 공급자 토큰을 확인하고 Firebase Custom Token을 발급하도록 구성했습니다. 일회성 인증 요청으로 토큰 교환을 처리하고, 서버 함수에 회귀 테스트를 추가했습니다.",
      result:
        "카카오·네이버 사용자도 Google 로그인 사용자와 같은 Firebase 계정 구조와 보안 규칙을 사용하게 되었습니다.",
    },
    {
      issue:
        "네이버 지도 Client ID가 설정되지 않은 환경에서는 앱이 시작 단계에서 예외를 던지며 실행되지 않아, 지도와 무관한 화면을 작업하는 팀원도 개발을 진행할 수 없었습니다.",
      solution:
        "Client ID가 없으면 예외 대신 로그를 남기고 네이버 지도 초기화만 건너뛰도록 앱 시작 로직을 수정했습니다.",
      result:
        "키가 없는 개발 환경에서도 앱을 실행할 수 있게 되어 팀원별 작업 환경 차이로 인한 작업 중단을 줄였습니다.",
    },
  ],
  collaboration: [
    "팀 프로젝트 저장소를 비공개로 운영해 코드와 배포 링크는 공개하지 않음",
    "Jira 이슈 번호 단위로 브랜치를 만들고 Pull Request 리뷰 후 develop 브랜치에 병합",
    "API 키 등 실행에 필요한 설정은 git에 올리지 않고 예시 파일과 설정 문서로 공유",
    "Firestore Security Rules를 프로젝트 파일로 함께 관리해 팀원 간 설정 일치",
    "Figma로 화면 시안을 공유하고, 시안 변경 사항을 이슈 단위로 반영",
  ],
  screenshots: [
    {
      src: IMG1,
      alt: "메인 홈 화면",
      caption: "메인 홈 화면",
    },
    {
      src: IMG2,
      alt: "산책 기록 첫 화면",
      caption: "산책 기록 첫 화면",
    },
    {
      src: IMG3,
      alt: "산책 기록 중 화면",
      caption: "산책 기록 중 화면",
    },
    {
      src: IMG4,
      alt: "반려동물 건강기록 관리 화면",
      caption: "반려동물 건강기록 관리 화면",
    },
    {
      src: IMG5,
      alt: "예방접종 상세 내역 화면",
      caption: "예방접종 상세 내역 화면",
    },
  ],
  learnings: [
    "Firebase Security Rules 덮어쓰기 문제를 겪으며, 협업에서는 Console에서 직접 수정하기보다 설정 파일을 프로젝트와 함께 관리하고 팀원 간 같은 환경을 유지하는 것이 중요하다는 점을 배웠습니다.",
    "몸무게 그래프를 구현하며 고정된 UI만 고려하지 않고 실제 데이터의 범위와 변화에 맞춰 화면이 대응해야 사용자가 정보를 명확하게 이해할 수 있다는 점을 배웠습니다.",
    "소셜 로그인과 날씨 카드를 구현하며, 외부 API 키와 토큰 처리는 앱이 아닌 서버 함수에 두는 것이 보안과 유지보수 측면에서 낫다는 점을 경험했습니다.",
  ],
  retrospective: [
    "화면 구현에서 시작했지만 데이터 저장 구조, 서버 함수, 테스트까지 다루면서 기능 하나를 끝까지 책임지는 범위를 넓혀 가고 있습니다.",
    "이슈 단위 브랜치와 PR 리뷰로 작업하면서 변경 범위를 작게 나누고 설명을 남기는 습관이 생겼습니다.",
    "앞으로는 건강 기록 데이터를 바탕으로 한 알림과 통계 화면까지 확장해 보고자 합니다.",
  ],
  image1: cover,
};

export default function ProjectDetailPetMilyData() {
  return <ProjectDetail {...petMilyData} />;
}
