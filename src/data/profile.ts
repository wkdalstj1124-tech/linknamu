// 화면에 보이는 내용은 이 파일만 고치면 바뀝니다.

export type LinkItem = {
  id: "instagram" | "youtube"; // 아이콘 선택과 나중의 클릭 수 저장에 쓰는 이름
  label: string;
  url: string;
};

export const profile = {
  name: "일리아 토푸리아(엘 마타도르)",
  bio: "UFC 페더급, 라이트급 챔피언",
  image: "/topuria.png", // public 폴더에 있는 사진 파일 이름
};

export const links: LinkItem[] = [
  { id: "instagram", label: "instagram", url: "https://www.instagram.com/iliatopuria/" },
  { id: "youtube", label: "youtube", url: "https://www.youtube.com/@iliatopuriaufc" },
];
