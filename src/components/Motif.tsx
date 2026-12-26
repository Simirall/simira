const paths = {
  Misskey:
    "M2 12 3 3l5 4q4-1 8 0l5-4 1 9q0 7-10 7l-6 3 1-4q-5-1-5-6ZM8 11v2m8-2v2m-6 1q2 2.5 4 0",
  post: "M3 3l18 7-8 3-3 8L3 3Zm0 0 10 10",
  code: "M7 6l-5 6 5 6M17 6l5 6-5 6M14 3l-4 18",
  brush: "M8 15C11 9 19 1 21 3S15 14 10 17M8 15q-3-1-4 3-.4 2-2 3 9 1 8-4Z",
  blog: "M2 5Q7 3 12 6Q17 3 22 5V19Q17 17 12 20Q7 17 2 19ZM12 6V20M6 9Q8 9 8 12V15M8 12Q8 10 9.5 10M15 10l4-1M15 14l4-1",
  shop: "M3 10l2-7h14l2 7a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0ZM9 10l1-7m5 7-1-7M5 13v8h14v-8M10 21v-5h4v5",
  gift: "M3 9h18v4H3ZM5 13v8h14v-8M12 9v12M12 9C4 9 3 3 7 3q4 0 5 6ZM12 9c8 0 9-6 5-6q-4 0-5 6Z",
  crown: "M3 7l5 4 4-8 4 8 5-4-2 10H5L3 7Zm3 13h12",
  React:
    "M22.5 12a10.5 4 0 1 1-21 0 10.5 4 0 1 1 21 0ZM17.25 21.09a10.5 4 60 1 1-10.5-18.18 10.5 4 60 1 1 10.5 18.18ZM17.25 2.91a10.5 4-60 1 1-10.5 18.18 10.5 4-60 1 1 10.5-18.18Z",
  Galaxy:
    "M8 2h8q2 0 2 2v16q0 2-2 2H8q-2 0-2-2V4q0-2 2-2Zm3 17h2m-1-13q.5 4 3.5 4.5Q12.5 11 12 15q-.5-4-3.5-4.5Q11.5 10 12 6Z",
  福丸小糸:
    "M8 6.5C8 0 16 0 16 6.5C22.5 4.5 25 12.5 18.5 14.5C22.5 20 16 24.5 12 19C8 24.5 1.5 20 5.5 14.5C-1 12.5 1.5 4.5 8 6.5ZM14.5 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z",
  松屋: "M2 12h20q-2 8-10 8T2 12ZM8 19.5V22h8v-2.5M4 12q0-4 4-3 2-3 5-1t4 0q3 0 3 4M9 5c1.5-1.5-1.5-2 0-3.5M15 5c1.5-1.5-1.5-2 0-3.5",
  マーボーカレー:
    "M3 10C-2 17 6 21 12 21s14-4 9-10M3 10q3-4 10-2 1-4 5-3 4 1 3 8-3 4-8 1 1-3 0-6M5 10.5h2.5V13H5Zm4 4h2.5V17H9Z",
};
export function Motif({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="24"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 24 24"
      width="24"
    >
      <path d={paths[name]} />
      {name === "React" && (
        <circle cx="12" cy="12" fill="currentColor" r="1.8" stroke="none" />
      )}
    </svg>
  );
}
